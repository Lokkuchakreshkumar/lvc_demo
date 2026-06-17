import { useState, useEffect } from 'react';
import { User, Lightbulb, BookOpen, Server, Box, Briefcase, Phone } from 'lucide-react';

const navItems = [
  { name: 'About us', icon: User },
  { name: 'Insights', icon: Lightbulb },
  { name: 'Blog', icon: BookOpen },
  { name: 'IT Services', icon: Server },
  { name: 'Products', icon: Box },
  { name: 'Careers', icon: Briefcase },
  { name: 'Contact Us', icon: Phone }
];

export function FloatingNav() {
  const [active, setActive] = useState('About us');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let upScrollAccumulator = 0;
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;

          if (currentScrollY < 50) {
            setIsScrolled(false);
            upScrollAccumulator = 0;
          } else if (currentScrollY > lastScrollY) {
            // Scrolling down - collapse instantly and reset scroll-up accumulator
            setIsScrolled(true);
            upScrollAccumulator = 0;
          } else if (currentScrollY < lastScrollY) {
            // Scrolling up - accumulate up-scroll distance
            const deltaY = lastScrollY - currentScrollY;
            upScrollAccumulator += deltaY;

            // Expand only after 380px of continuous up-scroll
            if (upScrollAccumulator > 380) {
              setIsScrolled(false);
            }
          }

          lastScrollY = currentScrollY;
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-8 left-1/2 -translate-x-1/2 z-50">
      <nav className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-2 sm:py-2.5 rounded-full bg-black/40 backdrop-blur-sm border border-white/10 shadow-2xl shadow-black/50 transition-all duration-500">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.name}
              onClick={() => setActive(item.name)}
              className={`
                relative flex items-center justify-center rounded-full font-medium transition-all duration-500 overflow-hidden h-9 sm:h-10
                ${isScrolled ? 'px-2.5 sm:px-3' : 'px-2.5 sm:px-3 lg:px-5'}
                ${active === item.name ? 'text-white' : 'text-gray-400 hover:text-white'}
              `}
              title={isScrolled ? item.name : undefined}
            >
              {active === item.name && (
                <div className="absolute inset-0 bg-white/10 rounded-full shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)] transition-all duration-300" />
              )}
              <div className="relative z-10 flex items-center justify-center">
                <div className={`flex items-center justify-center transition-all duration-500 overflow-hidden ${isScrolled ? 'w-4 sm:w-5 opacity-100' : 'w-4 opacity-100 lg:w-0 lg:opacity-0'}`}>
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                </div>
                <div className={`transition-all duration-500 whitespace-nowrap overflow-hidden text-xs sm:text-sm ${isScrolled ? 'max-w-0 opacity-0' : 'max-w-0 opacity-0 lg:max-w-[120px] lg:opacity-100'}`}>
                  {item.name}
                </div>
              </div>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
