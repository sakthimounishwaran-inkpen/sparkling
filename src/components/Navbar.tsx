import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { TheRouteLogo } from './TheRouteLogo';

const NAV_LINKS = [
  { label: 'ABOUT US', href: '#about' },
  { label: 'TALENT', href: '#talent' },
  { label: 'PRODUCTION', href: '#production' },
  { label: 'EVENTS', href: '#events' },
  { label: 'MUSIC VIDEOS', href: '#music-videos' },
  { label: 'BRAND COLLABORATIONS', href: '#brand-collaborations' },
  { label: 'CONTACT', href: '#contact' },
];

interface NavbarProps {
  onSelectPortfolioCategory: (category: string) => void;
}

export function Navbar({ onSelectPortfolioCategory }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById('top');
      if (hero) {
        const rect = hero.getBoundingClientRect();
        setScrolled(rect.bottom <= 96);
      } else {
        setScrolled(window.scrollY > 48);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (href === '#production') onSelectPortfolioCategory('Film Production');
    else if (href === '#events') onSelectPortfolioCategory('Live Event');
    else if (href === '#music-videos') onSelectPortfolioCategory('Music Video');
    else if (href === '#brand-collaborations') onSelectPortfolioCategory('Brand Collaboration');
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FFF6F1]/95 backdrop-blur-md border-b border-[#141210]/10 py-2.5'
          : 'bg-black border-b border-white/10 py-4 md:py-5'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-5 md:px-10 flex items-center justify-between gap-8">
        <a
          href="#top"
          className={`inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 ${
            scrolled
              ? 'text-[#141210] focus-visible:outline-[#141210]'
              : 'text-white focus-visible:outline-white'
          }`}
          aria-label="Sparkling Events & Entertainment — Back to top"
        >
          <TheRouteLogo
            className={
              scrolled
                ? 'h-12 md:h-14 w-auto transition-all duration-200'
                : 'h-16 md:h-[76px] w-auto transition-all duration-200'
            }
          />
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center justify-between flex-1 max-w-[980px] gap-6"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => handleNavClick(item.href)}
              className={`font-display text-[17px] xl:text-[18px] tracking-[0.04em] whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 ${
                scrolled
                  ? 'text-[#141210] after:bg-[#141210] focus-visible:outline-[#141210]'
                  : 'text-white hover:text-[#F4BC52] after:bg-[#F4BC52] focus-visible:outline-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md transition-colors focus-visible:outline-2 ${
            scrolled
              ? 'text-[#141210] hover:bg-[#141210]/10 focus-visible:outline-[#141210]'
              : 'text-white hover:bg-white/10 focus-visible:outline-white'
          }`}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className={`lg:hidden px-6 py-5 shadow-md ${
            scrolled
              ? 'bg-[#FFF6F1] border-b border-[#141210]/12'
              : 'bg-black border-b border-white/15'
          }`}
        >
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={`block py-2 font-display text-xl tracking-[0.05em] transition-colors ${
                    scrolled
                      ? 'text-[#141210] hover:text-[#B5720C]'
                      : 'text-white hover:text-[#F4BC52]'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
