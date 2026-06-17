import { Zap, ShieldCheck, Layers, Users, BadgeCheck, Sparkles } from 'lucide-react';
import { useState } from 'react';

const features = [
  {
    icon: Zap,
    title: 'High-Speed Compilation',
    description: 'Utilize the native Tailwind CSS v4 compiler alongside Vite HMR for instantaneous hot updates. Lightning-fast iteration without the wait.'
  },
  {
    icon: ShieldCheck,
    title: 'Production-Ready Safety',
    description: 'Comprehensive try-catch logic wraps state boundaries to guarantee the app remains functional in critical states. Zero crashes in production.'
  },
  {
    icon: Layers,
    title: 'Modern Tech Stack',
    description: 'Built using React 19, Vite, and Tailwind CSS v4 to provide the absolute fastest runtime speeds and developer experience available today.'
  },
  {
    icon: Users,
    title: 'In-House Engineering Experts',
    description: 'Software professionals who understand your business. No outsourced support. Direct access to engineers who speak your language and solve your problems.'
  },
  {
    icon: BadgeCheck,
    title: 'Transparent Pricing',
    description: 'Flat-rate pricing you can predict and budget. SAM.gov registered with a verified CAGE Code for compliant enterprise and government delivery.'
  },
  {
    icon: Sparkles,
    title: 'AI-Powered Solutions',
    description: 'Native AI delivers instant insights, early warnings, and real-time forecasts. Our systems analyze your data and flag risks before they impact your application.'
  }
];

export function FeaturesList() {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <section
      id="features"
      className="bg-[#000311] md:bg-[#01020E] max-w-7xl mx-auto w-full py-10"
    >
      <div className="w-full flex flex-col">
        {/* Top border of the first item */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }} />

        {features.map((feature, idx) => {
          try {
            const Icon = feature.icon;
            const isActive = hoveredIdx === idx;

            return (
              <div
                key={idx}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                style={{ position: 'relative', overflow: 'hidden', cursor: 'pointer', borderBottom: '1px solid rgba(255,255,255,0.07)' }}
              >
                {/*
                  Radial purple glow anchored at the CENTER BOTTOM (50% 100%).
                */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    pointerEvents: 'none',
                    transition: 'opacity 0.45s ease',
                    opacity: isActive ? 1 : 0,
                    background:
                      'radial-gradient(50% 100% at 50% 100%, rgba(124, 58, 237, 0.35) 0%, rgba(88, 28, 135, 0.15) 60%, transparent 100%)'
                  }}
                />

                {/* Row content */}
                <div
                  className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between p-8 md:px-8 md:py-10 gap-4 md:gap-8"
                >
                  {/* LEFT COLUMN: Icon + Title */}
                  <div className="flex items-center gap-4 md:gap-6 w-full md:w-[45%]">
                    {/* Icon container */}
                    <div
                      style={{
                        flexShrink: 0,
                        width: '2.5rem',
                        height: '2.5rem',
                        borderRadius: '0.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'background 0.3s ease',
                        background: isActive
                          ? 'linear-gradient(135deg, #7c3aed 0%, #4c1d95 100%)'
                          : 'transparent'
                      }}
                    >
                      <Icon
                        style={{
                          width: '1.25rem',
                          height: '1.25rem',
                          flexShrink: 0,
                          transition: 'color 0.3s ease',
                          color: isActive ? '#ffffff' : 'rgba(255,255,255,0.4)'
                        }}
                      />
                    </div>

                    {/* Title */}
                    <h3
                      className="m-0 font-display font-semibold text-2xl md:text-[2.1rem] leading-tight"
                      style={{
                        color: isActive ? '#ffffff' : '#f3f4f6'
                      }}
                    >
                      {feature.title}
                    </h3>
                  </div>

                  {/* RIGHT COLUMN: Description */}
                  <div className="w-full md:w-[45%] pl-[3.5rem] md:pl-0">
                    <p
                      className="m-0 text-[0.95rem] md:text-[0.9rem] leading-relaxed"
                      style={{
                        color: 'rgba(156,163,175,0.9)'
                      }}
                    >
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          } catch (e) {
            console.error("Error rendering feature", e);
            return null;
          }
        })}
      </div>
    </section>
  );
}
