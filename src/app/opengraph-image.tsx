import { ImageResponse } from 'next/og';

export const alt = 'GARDENSCAPE AGRITECH — Where Nature Meets Innovation';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

const PILLS = [
  'Landscape Design',
  'Execution',
  'Wholesale Nursery',
  'Organic Media',
];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          backgroundColor: '#1A3A27',
          padding: '36px',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            border: '2px solid rgba(213, 160, 75, 0.6)',
            borderRadius: '28px',
            padding: '48px 56px',
            backgroundColor: '#1A3A27',
          }}
        >
          {/* Top Eyebrow */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                color: '#D5A04B',
                fontSize: '18px',
                fontWeight: 700,
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                fontFamily: 'sans-serif',
              }}
            >
              <span>GARDENSCAPE AGRITECH • PUNE, INDIA</span>
            </div>
            <div
              style={{
                display: 'flex',
                padding: '8px 18px',
                borderRadius: '999px',
                border: '1px solid rgba(213, 160, 75, 0.45)',
                color: '#F5F2E9',
                fontSize: '16px',
                fontFamily: 'sans-serif',
              }}
            >
              Blueprint to Bloom
            </div>
          </div>

          {/* Center Brand Headline */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            <div
              style={{
                display: 'flex',
                fontSize: '64px',
                fontWeight: 700,
                color: '#F5F2E9',
                letterSpacing: '0.04em',
                lineHeight: 1.08,
              }}
            >
              GARDENSCAPE AGRITECH
            </div>
            <div
              style={{
                display: 'flex',
                fontSize: '34px',
                fontStyle: 'italic',
                color: '#D5A04B',
              }}
            >
              Where Nature Meets Innovation
            </div>
          </div>

          {/* Pills & Contact Strip */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
            }}
          >
            <div
              style={{
                display: 'flex',
                gap: '12px',
                flexWrap: 'wrap',
              }}
            >
              {PILLS.map((pill) => (
                <div
                  key={pill}
                  style={{
                    display: 'flex',
                    padding: '10px 20px',
                    borderRadius: '999px',
                    backgroundColor: 'rgba(245, 242, 233, 0.1)',
                    border: '1px solid rgba(245, 242, 233, 0.25)',
                    color: '#F5F2E9',
                    fontSize: '18px',
                    fontFamily: 'sans-serif',
                  }}
                >
                  {pill}
                </div>
              ))}
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderTop: '1px solid rgba(213, 160, 75, 0.35)',
                paddingTop: '18px',
                color: '#F5F2E9',
                fontSize: '20px',
                fontFamily: 'sans-serif',
              }}
            >
              <span>+91 92846 19573 • @gardenscape.agritech</span>
              <span style={{ color: '#D5A04B' }}>shreekantlohagale@gmail.com</span>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
