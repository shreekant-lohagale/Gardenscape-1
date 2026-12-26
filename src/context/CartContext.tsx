'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from 'react';
import { usePathname, useRouter } from 'next/navigation';
import gsap from 'gsap';
import type { CartItem, CatalogItem, ProductItem } from '@/types';

const CART_STORAGE_KEY = 'gardenscape_bag_v2';
const PREFS_STORAGE_KEY = 'gardenscape_inquiry_prefs_v1';
const TOAST_DURATION_MS = 2800; // Synced with Toast.tsx GSAP progress hairline
const STICKY_NAV_OFFSET_PX = 96;

interface PersistedInquiryPrefs {
  selectedOfferings?: string[];
  clientType?: string;
}

interface CartContextValue {
  // Core Bag State
  cartItems: CartItem[];
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  toggleCartOpen: () => void;
  cartCount: number;
  uniqueItemCount: number;
  isHydrated: boolean;
  lastAddedItemId: string | null;
  lastAddedAt: number;
  getCartQty: (id: string) => number;
  getVariantQty: (id: string, variant: string) => number;
  isInBag: (id: string, variant?: string) => boolean;
  addToBag: (product: ProductItem, variantLabel?: string, qty?: number) => void;
  updateQty: (id: string, delta: number, variant?: string) => void;
  setItemQty: (id: string, nextQty: number, variant?: string) => void;
  removeFromBag: (id: string, variant?: string) => void;
  clearBag: () => void;
  canUndoBag: boolean;
  undoLastBagChange: () => void;

  // Quick View Modal State
  quickViewItem: CatalogItem | null;
  quickViewVariant: string;
  setQuickViewVariant: (variant: string) => void;
  openQuickView: (item: CatalogItem) => void;
  closeQuickView: () => void;

  // Inquiry Form & Consultation Preferences
  selectedOfferings: string[];
  setSelectedOfferings: Dispatch<SetStateAction<string[]>>;
  toggleOfferingChip: (name: string) => void;
  clearSelectedOfferings: () => void;
  clientType: string;
  setClientType: (type: string) => void;

  // Toast Notification Controls
  toastMsg: string;
  toastId: number;
  showToast: (msg: string, durationMs?: number) => void;
  dismissToast: () => void;

  // Animated Navigation Helpers
  scrollToContact: () => void;
  jumpToContactWithSelection: (offeringName?: string, presetClientType?: string) => void;
  proceedBagToInquiry: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

/** Safely validate parsed localStorage cart arrays so malformed data never crashes hydration */
function sanitizeCartItems(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((entry): entry is CartItem => {
      if (!entry || typeof entry !== 'object') return false;
      const item = entry as Partial<CartItem>;
      return (
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        typeof item.variant === 'string' &&
        typeof item.image === 'string' &&
        typeof item.qty === 'number' &&
        Number.isFinite(item.qty) &&
        item.qty > 0
      );
    })
    .map((item) => ({
      id: item.id,
      name: item.name,
      variant: item.variant,
      price: item.price ?? null,
      image: item.image,
      qty: Math.max(1, Math.floor(item.qty)),
    }));
}

export function CartProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpenState] = useState(false);
  const [quickViewItem, setQuickViewItem] = useState<CatalogItem | null>(null);
  const [quickViewVariant, setQuickViewVariant] = useState('');
  const [selectedOfferings, setSelectedOfferings] = useState<string[]>([
    'Landscape Execution',
  ]);
  const [clientType, setClientType] = useState('Homeowner');
  const [toastMsg, setToastMsg] = useState('');
  const [toastId, setToastId] = useState(0);
  const [isHydrated, setIsHydrated] = useState(false);
  const [lastAddedItemId, setLastAddedItemId] = useState<string | null>(null);
  const [lastAddedAt, setLastAddedAt] = useState<number>(0);
  const [undoSnapshot, setUndoSnapshot] = useState<CartItem[] | null>(null);

  const hasHydratedRef = useRef(false);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scrollTweenRef = useRef<gsap.core.Tween | null>(null);
  const pendingContactScrollRef = useRef(false);

  // ==========================================================================
  // 1. HYDRATION-SAFE STORAGE RESTORE + CROSS-TAB SYNC
  // ==========================================================================
  useEffect(() => {
    try {
      const savedBag = window.localStorage.getItem(CART_STORAGE_KEY);
      if (savedBag) {
        const sanitized = sanitizeCartItems(JSON.parse(savedBag));
        if (sanitized.length > 0) {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setCartItems(sanitized);
        }
      }

      const savedPrefs = window.localStorage.getItem(PREFS_STORAGE_KEY);
      if (savedPrefs) {
        const parsed = JSON.parse(savedPrefs) as PersistedInquiryPrefs;
        if (Array.isArray(parsed.selectedOfferings) && parsed.selectedOfferings.length > 0) {
          setSelectedOfferings(
            parsed.selectedOfferings.filter((v): v is string => typeof v === 'string')
          );
        }
        if (typeof parsed.clientType === 'string' && parsed.clientType.trim()) {
          setClientType(parsed.clientType);
        }
      }
    } catch {
      // Ignore storage read errors in restricted browsing modes
    } finally {
      hasHydratedRef.current = true;
      setIsHydrated(true);
    }

    // Keep Inquiry Bag synchronized across multiple open tabs (e.g., /shop and /)
    const handleStorageSync = (event: StorageEvent) => {
      if (event.key === CART_STORAGE_KEY && event.newValue) {
        try {
          setCartItems(sanitizeCartItems(JSON.parse(event.newValue)));
        } catch {
          // Ignore malformed cross-tab data
        }
      }
    };

    window.addEventListener('storage', handleStorageSync);
    return () => window.removeEventListener('storage', handleStorageSync);
  }, []);

  // Persist cartItems after initial hydration
  useEffect(() => {
    if (!hasHydratedRef.current) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  // Persist inquiry preferences (clientType & selectedOfferings) across navigation
  useEffect(() => {
    if (!hasHydratedRef.current) return;
    try {
      const payload: PersistedInquiryPrefs = { selectedOfferings, clientType };
      window.localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [selectedOfferings, clientType]);

  // Cleanup active timers and GSAP scroll tweens on unmount
  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      scrollTweenRef.current?.kill();
    };
  }, []);

  // Subtle global keyboard shortcut: Alt + B toggles Inquiry Bag
  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if (!event.altKey || event.key.toLowerCase() !== 'b') return;
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      event.preventDefault();
      setQuickViewItem(null);
      setCartOpenState((prev) => !prev);
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  // ==========================================================================
  // 2. TOAST NOTIFICATION ENGINE
  // ==========================================================================
  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToastMsg('');
  }, []);

  const showToast = useCallback((msg: string, durationMs = TOAST_DURATION_MS) => {
    setToastMsg(msg);
    setToastId((prev) => prev + 1);

    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }

    toastTimerRef.current = setTimeout(() => {
      setToastMsg('');
      toastTimerRef.current = null;
    }, durationMs);
  }, []);

  // ==========================================================================
  // 3. MODAL EXCLUSIVITY (BAG DRAWER & QUICK VIEW NEVER STACK AWKWARDLY)
  // ==========================================================================
  const setCartOpen = useCallback((open: boolean) => {
    if (open) setQuickViewItem(null);
    setCartOpenState(open);
  }, []);

  const toggleCartOpen = useCallback(() => {
    setCartOpenState((prev) => {
      const next = !prev;
      if (next) setQuickViewItem(null);
      return next;
    });
  }, []);

  const openQuickView = useCallback((item: CatalogItem) => {
    setCartOpenState(false);
    setQuickViewItem(item);
    setQuickViewVariant(item.variants?.[0] || item.unit || '');
  }, []);

  const closeQuickView = useCallback(() => {
    setQuickViewItem(null);
  }, []);

  // ==========================================================================
  // 4. INQUIRY BAG METRICS & MUTATIONS (WITH UNDO SNAPSHOTS)
  // ==========================================================================
  const cartCount = useMemo(
    () => cartItems.reduce((acc, item) => acc + item.qty, 0),
    [cartItems]
  );

  const uniqueItemCount = cartItems.length;

  const getCartQty = useCallback(
    (id: string) =>
      cartItems
        .filter((i) => i.id === id)
        .reduce((sum, item) => sum + item.qty, 0),
    [cartItems]
  );

  const getVariantQty = useCallback(
    (id: string, variant: string) =>
      cartItems.find((i) => i.id === id && i.variant === variant)?.qty ?? 0,
    [cartItems]
  );

  const isInBag = useCallback(
    (id: string, variant?: string) =>
      cartItems.some((i) => (variant ? i.id === id && i.variant === variant : i.id === id)),
    [cartItems]
  );

  const addToBag = useCallback(
    (product: ProductItem, variantLabel = '', qty = 1) => {
      const chosenVariant = variantLabel || product.variants?.[0] || product.unit;
      const safeQty = Math.max(1, Math.floor(qty));

      setCartItems((prev) => {
        const existing = prev.find(
          (i) => i.id === product.id && i.variant === chosenVariant
        );
        if (existing) {
          return prev.map((i) =>
            i.id === product.id && i.variant === chosenVariant
              ? { ...i, qty: i.qty + safeQty }
              : i
          );
        }
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            variant: chosenVariant,
            price: product.price ?? null,
            image: product.image,
            qty: safeQty,
          },
        ];
      });

      setUndoSnapshot(null);
      setLastAddedItemId(product.id);
      setLastAddedAt(Date.now());
      showToast(
        safeQty > 1
          ? `Added ${safeQty} × ${product.name} to Inquiry Bag`
          : `Added ${product.name} to Inquiry Bag`
      );
    },
    [showToast]
  );

  const updateQty = useCallback(
    (id: string, delta: number, variant?: string) => {
      let removedName = '';

      setCartItems((prev) => {
        let updated = false;
        const nextList: CartItem[] = [];

        for (const item of prev) {
          const matches = variant
            ? item.id === id && item.variant === variant
            : item.id === id && !updated;

          if (matches) {
            updated = true;
            const nextQty = item.qty + delta;
            if (nextQty > 0) {
              nextList.push({ ...item, qty: nextQty });
            } else {
              removedName = item.name;
              setUndoSnapshot(prev);
            }
          } else {
            nextList.push(item);
          }
        }

        return nextList;
      });

      if (removedName) {
        showToast(`Removed ${removedName} from Inquiry Bag`);
      }
    },
    [showToast]
  );

  const setItemQty = useCallback(
    (id: string, nextQty: number, variant?: string) => {
      const safeQty = Math.floor(nextQty);
      setCartItems((prev) => {
        if (safeQty <= 0) {
          setUndoSnapshot(prev);
          return prev.filter((i) =>
            variant ? !(i.id === id && i.variant === variant) : i.id !== id
          );
        }
        let updated = false;
        return prev.map((i) => {
          const matches = variant
            ? i.id === id && i.variant === variant
            : i.id === id && !updated;
          if (matches) {
            updated = true;
            return { ...i, qty: safeQty };
          }
          return i;
        });
      });
    },
    []
  );

  const removeFromBag = useCallback(
    (id: string, variant?: string) => {
      let removedName = '';
      setCartItems((prev) => {
        const target = prev.find((i) =>
          variant ? i.id === id && i.variant === variant : i.id === id
        );
        if (target) {
          removedName = target.name;
          setUndoSnapshot(prev);
        }
        return prev.filter((i) =>
          variant ? !(i.id === id && i.variant === variant) : i.id !== id
        );
      });

      if (removedName) {
        showToast(`Removed ${removedName} from Inquiry Bag`);
      }
    },
    [showToast]
  );

  const clearBag = useCallback(() => {
    setCartItems((prev) => {
      if (prev.length > 0) setUndoSnapshot(prev);
      return [];
    });
  }, []);

  const undoLastBagChange = useCallback(() => {
    if (!undoSnapshot || undoSnapshot.length === 0) return;
    setCartItems(undoSnapshot);
    setUndoSnapshot(null);
    showToast('Restored Inquiry Bag items');
  }, [undoSnapshot, showToast]);

  // ==========================================================================
  // 5. GSAP OFFSET-AWARE SMOOTH SCROLL + ARRIVAL HIGHLIGHT PULSE
  // ==========================================================================
  const animateScrollToContactEl = useCallback((el: HTMLElement) => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const targetY = Math.max(
      0,
      el.getBoundingClientRect().top + window.scrollY - STICKY_NAV_OFFSET_PX
    );

    const pulseContactForm = () => {
      const highlightTarget = el.querySelector('form') || el;
      gsap.fromTo(
        highlightTarget,
        { boxShadow: '0 0 0 0px rgba(213, 160, 75, 0)' },
        {
          boxShadow: '0 0 0 6px rgba(213, 160, 75, 0.35)',
          duration: 0.45,
          yoyo: true,
          repeat: 1,
          ease: 'power2.out',
          clearProps: 'boxShadow',
        }
      );
    };

    if (prefersReduced) {
      window.scrollTo(0, targetY);
      return;
    }

    scrollTweenRef.current?.kill();
    const proxy = { y: window.scrollY };
    scrollTweenRef.current = gsap.to(proxy, {
      y: targetY,
      duration: 0.9,
      ease: 'power3.inOut',
      onUpdate: () => window.scrollTo(0, proxy.y),
      onComplete: pulseContactForm,
    });
  }, []);

  // Complete any cross-page jump to #contact once navigation to "/" mounts the section
  useEffect(() => {
    if (!pendingContactScrollRef.current) return;
    const timer = setTimeout(() => {
      const el = document.getElementById('contact');
      if (el) {
        pendingContactScrollRef.current = false;
        animateScrollToContactEl(el);
      }
    }, 180);
    return () => clearTimeout(timer);
  }, [pathname, animateScrollToContactEl]);

  const scrollToContact = useCallback(() => {
    const el = document.getElementById('contact');
    if (el) {
      animateScrollToContactEl(el);
    } else {
      pendingContactScrollRef.current = true;
      router.push('/#contact');
    }
  }, [animateScrollToContactEl, router]);

  // ==========================================================================
  // 6. OFFERING SELECTION & CONSULTATION HANDOFF HELPERS
  // ==========================================================================
  const toggleOfferingChip = useCallback((name: string) => {
    setSelectedOfferings((prev) =>
      prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name]
    );
  }, []);

  const clearSelectedOfferings = useCallback(() => {
    setSelectedOfferings([]);
  }, []);

  const jumpToContactWithSelection = useCallback(
    (offeringName?: string, presetClientType?: string) => {
      if (offeringName) {
        setSelectedOfferings((prev) =>
          prev.includes(offeringName) ? prev : [...prev, offeringName]
        );
      }
      if (presetClientType) {
        setClientType(presetClientType);
      }
      setCartOpenState(false);
      setQuickViewItem(null);

      if (offeringName) {
        showToast(`Selected "${offeringName}" for your quote`);
      }
      scrollToContact();
    },
    [scrollToContact, showToast]
  );

  const proceedBagToInquiry = useCallback(() => {
    const names = cartItems.map((i) => i.name);
    setSelectedOfferings((prev) => Array.from(new Set([...prev, ...names])));
    setCartOpenState(false);
    setQuickViewItem(null);
    showToast('Inquiry Bag attached to Quote Form');
    scrollToContact();
  }, [cartItems, scrollToContact, showToast]);

  const value = useMemo<CartContextValue>(
    () => ({
      cartItems,
      cartOpen,
      setCartOpen,
      toggleCartOpen,
      cartCount,
      uniqueItemCount,
      isHydrated,
      lastAddedItemId,
      lastAddedAt,
      getCartQty,
      getVariantQty,
      isInBag,
      addToBag,
      updateQty,
      setItemQty,
      removeFromBag,
      clearBag,
      canUndoBag: Boolean(undoSnapshot && undoSnapshot.length > 0),
      undoLastBagChange,
      quickViewItem,
      quickViewVariant,
      setQuickViewVariant,
      openQuickView,
      closeQuickView,
      selectedOfferings,
      setSelectedOfferings,
      toggleOfferingChip,
      clearSelectedOfferings,
      clientType,
      setClientType,
      toastMsg,
      toastId,
      showToast,
      dismissToast,
      scrollToContact,
      jumpToContactWithSelection,
      proceedBagToInquiry,
    }),
    [
      cartItems,
      cartOpen,
      setCartOpen,
      toggleCartOpen,
      cartCount,
      uniqueItemCount,
      isHydrated,
      lastAddedItemId,
      lastAddedAt,
      getCartQty,
      getVariantQty,
      isInBag,
      addToBag,
      updateQty,
      setItemQty,
      removeFromBag,
      clearBag,
      undoSnapshot,
      undoLastBagChange,
      quickViewItem,
      quickViewVariant,
      openQuickView,
      closeQuickView,
      selectedOfferings,
      toggleOfferingChip,
      clearSelectedOfferings,
      clientType,
      toastMsg,
      toastId,
      showToast,
      dismissToast,
      scrollToContact,
      jumpToContactWithSelection,
      proceedBagToInquiry,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}