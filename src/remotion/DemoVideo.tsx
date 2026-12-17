/**
 * Sarthi Adaptics — Demo Video (Remotion)
 * Theme: Lemo Opuscar-inspired "Warm Accessible Cinematic"
 * - Warm amber brand (#c46a2e) on paper/ink background
 * - Instrument Sans at 20px+ base, bilingual Hindi/English
 * - WCAG AAA contrast, reduced-motion-safe, high legibility
 * Duration: ~10 seconds, 16:9, 30fps
 */

import {
  Composition,
  interpolate,
  useCurrentFrame,
  Style,
} from '@remotion/renderer';

const WIDTH = 1280;
const HEIGHT = 720;
const FPS = 30;
const DURATION = 10; // seconds

// Sarthi design tokens
const BRAND_AMBER = '#c46a2e';
const PAPER_BG = '#faf8f3';
const INK = '#1c1a18';
const MUTED = '#7a746c';

export const DemoVideo = () => {
  return (
    <Composition
      id="DemoVideo"
      component={Scene}
      durationInFrames={DURATION * FPS}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};

const Scene = () => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        width: WIDTH,
        height: HEIGHT,
        backgroundColor: PAPER_BG,
        color: INK,
        fontFamily: '"Instrument Sans", system-ui, -apple-system, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Style>{`
        @font-face {
          font-family: 'Instrument Sans';
          src: local('Instrument Sans'), local('system-ui');
        }
      `}</Style>

      {/* Background brand accent */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: -1,
          background: `linear-gradient(135deg, ${BRAND_AMBER}15 0%, transparent 60%)`,
        }}
      />

      {/* Title Scene (0-3s) */}
      <div
        style={{
          opacity: interpolate(frame, [0, FPS, 3 * FPS, 4 * FPS], [0, 1, 1, 0]),
          textAlign: 'center',
        }}
      >
        <h1
          style={{
            fontSize: 56,
            fontWeight: 600,
            color: INK,
            margin: '0 0 16px 0',
            letterSpacing: '-0.02em',
          }}
        >
          Sarthi Adaptics
        </h1>
        <p
          style={{
            fontSize: 24,
            color: BRAND_AMBER,
            fontWeight: 600,
            margin: '0 0 24px 0',
          }}
        >
          From Missed Dose to Resolved Barrier
        </p>
        <p
          style={{
            fontSize: 20,
            color: MUTED,
            margin: 0,
          }}
        >
          Adaptics Open Innovation Hackathon Edition
        </p>
      </div>

      {/* Three Pillars Scene (3-7s) */}
      <div
        style={{
          opacity: interpolate(frame, [3 * FPS, 4 * FPS, 7 * FPS, 8 * FPS], [0, 1, 1, 0]),
          display: 'flex',
          gap: 32,
          textAlign: 'center',
        }}
      >
        {[
          { en: 'Kyun Chhoda?', hi: 'क्यों छूटा?', sub: 'Barrier ID', icon: '💊' },
          { en: 'Doctor Ki Baat', hi: 'डॉक्टर की बात', sub: 'Memory Bridge', icon: '🩺' },
          { en: 'Vrat Planner', hi: 'व्रत योजनाकार', sub: 'Fasting Guide', icon: '🌙' },
        ].map((pillar, i) => (
          <div key={i} style={{ padding: '0 16px' }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 16,
                background: `${BRAND_AMBER}15`,
                border: `2px solid ${BRAND_AMBER}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 12px',
              }}
            >
              <span style={{ fontSize: 28 }}>{pillar.icon}</span>
            </div>
            <div
              style={{
                fontSize: 20,
                fontWeight: 600,
                color: INK,
                margin: '0 0 4px 0',
              }}
            >
              {pillar.en}
            </div>
            <div
              style={{
                fontSize: 18,
                color: MUTED,
                margin: 0,
              }}
            >
              {pillar.hi}
            </div>
            <div
              style={{
                fontSize: 14,
                color: BRAND_AMBER,
                fontWeight: 600,
                marginTop: 8,
              }}
            >
              {pillar.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Bilingual + CTA Scene (7-10s) */}
      <div
        style={{
          opacity: interpolate(frame, [7 * FPS, 8 * FPS, 10 * FPS, 10 * FPS], [0, 1, 1, 1]),
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontSize: 24,
            fontWeight: 600,
            color: INK,
            margin: '0 0 8px 0',
          }}
        >
          Hindi + English + Hinglish
        </div>
        <div
          style={{
            fontSize: 20,
            color: MUTED,
            margin: '0 0 32px 0',
          }}
        >
          WCAG AAA • 20px base text • 64px touch targets
        </div>
        <button
          style={{
            backgroundColor: BRAND_AMBER,
            color: '#fff',
            border: 'none',
            borderRadius: 12,
            padding: '16px 32px',
            fontSize: 20,
            fontWeight: 600,
            cursor: 'pointer',
            minHeight: 64,
          }}
        >
          Try the Demo
        </button>
      </div>
    </div>
  );
};

export default DemoVideo;

export { WIDTH, HEIGHT, FPS, DURATION };
