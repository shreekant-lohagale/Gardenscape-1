'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useRouter } from 'next/navigation';
import type { CartItem, CatalogItem, ProductItem } from '@/types';

const CART_STORAGE_KEY = 'gardenscape_bag_v2';

interface CartContextValue {
  cartItems: CartItem[];
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  cartCount: number;
  getCartQty: (id: string) => number;
  addToBag: (product: ProductItem, variantLabel?: string, qty?: number) => void;
  updateQty: (id: string, delta: number, variant?: string) => void;
  removeFromBag: (id: string, variant?: string) => void;
  clearBag: () => void;
  quickViewItem: CatalogItem | null;
  quickViewVariant: string;
  setQuickViewVariant: (variant: string) => void;
  openQuickView: (item: CatalogItem) => void;
  closeQuickView: () => void;
  selectedOfferings: string[];
  setSelectedOfferings: React.Dispatch<React.SetStateAction<string[]>>;
  toggleOfferingChip: (name: string) => void;
  clientType: string;
  setClientType: (type: string) => void;
  toastMsg: string;
  showToast: (msg: string) => void;
  jumpToContactWithSelection: (offeringName?: string, presetClientType?: string) => void;
  proceedBagToInquiry: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickViewItem, setQuickViewItem] = useState<CatalogItem | null>(null);
  const [quickViewVariant, setQuickViewVariant] = useState('');
  const [selectedOfferings, setSelectedOfferings] = useState<string[]>(['Landscape Execution']);
  const [clientType, setClientType] = useState('Homeowner');
  const [toastMsg, setToastMsg] = useState('');

  const hasHydratedRef = useRef(false);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Hydrate cartItems from localStorage after mount (hydration-safe)
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setCartItems(parsed);
        }
      }
    } catch {
      // Ignore storage read errors
    } finally {
      hasHydratedRef.current = true;
    }
  }, []);

  // Persist cartItems to localStorage when updated after hydration
  useEffect(() => {
    if (!hasHydratedRef.current) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage write errors
    }
  }, [cartItems]);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMsg('');
    }, 2400);
  }, []);

  const cartCount = useMemo(
    () => cartItems.reduce((acc, item) => acc + item.qty, 0),
    [cartItems]
  );

  const getCartQty = useCallback(
    (id: string) =>
      cartItems
        .filter((i) => i.id === id)
        .reduce((sum, item) => sum + item.qty, 0),
    [cartItems]
  );

  const addToBag = useCallback(
    (product: ProductItem, variantLabel = '', qty = 1) => {
      const chosenVariant = variantLabel || product.variants?.[0] || product.unit;
      const safeQty = Math.max(1, qty);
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
      showToast(`Added ${product.name} to Inquiry Bag`);
    },
    [showToast]
  );

  const updateQty = useCallback((id: string, delta: number, variant?: string) => {
    setCartItems((prev) => {
      let updated = false;
      return prev
        .map((i) => {
          const matches = variant ? i.id === id && i.variant === variant : i.id === id && !updated;
          if (matches) {
            updated = true;
            return { ...i, qty: i.qty + delta };
          }
          return i;
        })
        .filter((i) => i.qty > 0);
    });
  }, []);

  const removeFromBag = useCallback((id: string, variant?: string) => {
    setCartItems((prev) =>
      prev.filter((i) => (variant ? !(i.id === id && i.variant === variant) : i.id !== id))
    );
  }, []);

  const clearBag = useCallback(() => {
    setCartItems([]);
  }, []);

  const openQuickView = useCallback((item: CatalogItem) => {
    setQuickViewItem(item);
    setQuickViewVariant(item.variants?.[0] || '');
  }, []);

  const closeQuickView = useCallback(() => {
    setQuickViewItem(null);
  }, []);

  const toggleOfferingChip = useCallback((name: string) => {
    setSelectedOfferings((prev) =>
      prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name]
    );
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
      const el = document.getElementById('contact');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        router.push('/#contact');
      }
    },
    [router]
  );

  const proceedBagToInquiry = useCallback(() => {
    const names = cartItems.map((i) => i.name);
    setSelectedOfferings((prev) => Array.from(new Set([...prev, ...names])));
    setCartOpen(false);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      router.push('/#contact');
    }
  }, [cartItems, router]);

  const value = useMemo<CartContextValue>(
    () => ({
      cartItems,
      cartOpen,
      setCartOpen,
      cartCount,
      getCartQty,
      addToBag,
      updateQty,
      removeFromBag,
      clearBag,
      quickViewItem,
      quickViewVariant,
      setQuickViewVariant,
      openQuickView,
      closeQuickView,
      selectedOfferings,
      setSelectedOfferings,
      toggleOfferingChip,
      clientType,
      setClientType,
      toastMsg,
      showToast,
      jumpToContactWithSelection,
      proceedBagToInquiry,
    }),
    [
      cartItems,
      cartOpen,
      cartCount,
      getCartQty,
      addToBag,
      updateQty,
      removeFromBag,
      clearBag,
      quickViewItem,
      quickViewVariant,
      openQuickView,
      closeQuickView,
      selectedOfferings,
      toggleOfferingChip,
      clientType,
      toastMsg,
      showToast,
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
