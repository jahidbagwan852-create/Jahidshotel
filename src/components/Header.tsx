import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#specials', label: 'Specials' },
  { href: '#menu', label: 'Menu' },
  { href: '#gallery', label: 'Gallery' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 32);

      const sections = ['#home', '#about', '#specials', '#menu', '#gallery', '#contact'];
      const scrollPos = window.scrollY + 140;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.querySelector(sections[i]);
        if (el instanceof HTMLElement && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-[76px] transition-colors duration-200 ${
          isScrolled
            ? 'border-b border-[#c8a23d]/25 bg-[#111110]/95 backdrop-blur-md shadow-lg shadow-black/20'
            : 'border-b border-transparent bg-gradient-to-b from-[#111110]/80 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
          <a
            href="#home"
            className="font-display text-xl font-bold tracking-[0.14em] text-white uppercase whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#dfc066] sm:text-2xl"
          >
            JAHID HOTEL
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#dfc066] ${
                    isActive ? 'text-[#dfc066]' : 'text-[#f9f6ef]/85 hover:text-[#f0d78c]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-[#dfc066] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="hidden rounded-full bg-[#dfc066] px-5 py-2.5 text-sm font-semibold text-[#111110] whitespace-nowrap shrink-0 transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#f0d78c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#dfc066] lg:inline-flex"
            >
              Visit Us
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#dfc066]/40 bg-[#111110]/70 text-[#f0d78c] transition-colors hover:bg-[#23211e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dfc066] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-[#111110]/98 px-6 backdrop-blur-md lg:hidden"
        >
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
            className="absolute top-4 right-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#dfc066]/40 text-[#f0d78c] transition-colors hover:bg-[#23211e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dfc066]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="font-display text-3xl font-semibold text-[#f9f6ef] transition-colors hover:text-[#dfc066]"
            >
              {item.label}
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-4 rounded-full bg-[#dfc066] px-8 py-3 text-base font-semibold text-[#111110] transition-colors hover:bg-[#f0d78c]"
          >
            Visit Us
          </a>
        </div>
      )}
    </>
  );
}
