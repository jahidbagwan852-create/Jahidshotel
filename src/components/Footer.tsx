import { HOTEL_CONTACT } from '../data/hotelData';

export function Footer() {
  return (
    <footer className="border-t border-[#c8a23d]/20 bg-[#111110] py-16 text-[#f9f6ef]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <a
              href="#home"
              className="font-display text-2xl font-bold tracking-[0.14em] text-white uppercase"
            >
              JAHID HOTEL
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#c8c1b4]">
              A welcoming family restaurant in Natepute, Maharashtra dedicated to good food, great taste, and memorable family dining moments.
            </p>
          </div>

          <div>
            <h3 className="font-display text-xl font-bold text-[#f0d78c]">
              Quick Links
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-[#c8c1b4]">
              <li>
                <a href="#home" className="transition-colors hover:text-[#f0d78c]">
                  Home
                </a>
              </li>
              <li>
                <a href="#menu" className="transition-colors hover:text-[#f0d78c]">
                  Food Menu
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-[#f0d78c]">
                  About Us
                </a>
              </li>
              <li>
                <a href="#specials" className="transition-colors hover:text-[#f0d78c]">
                  Special Dishes
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-[#f0d78c]">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xl font-bold text-[#f0d78c]">
              Location
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#c8c1b4]">
              <li className="font-medium text-[#f9f6ef]">
                {HOTEL_CONTACT.locationShort}
              </li>
              <li className="leading-relaxed">{HOTEL_CONTACT.address}</li>
              <li>
                <a
                  href="#contact"
                  className="inline-block text-[#dfc066] hover:underline"
                >
                  View Map &amp; Directions
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xl font-bold text-[#f0d78c]">
              Connect
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#c8c1b4]">
              Follow us for seasonal specials, family dining updates, and festive thalis.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <a
                href={HOTEL_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="JAHID HOTEL Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#dfc066]/40 text-[#f0d78c] transition-colors hover:bg-[#dfc066] hover:text-[#111110]"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href={HOTEL_CONTACT.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="JAHID HOTEL Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#dfc066]/40 text-[#f0d78c] transition-colors hover:bg-[#dfc066] hover:text-[#111110]"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#c8c1b4]">
          <span>&copy; 2026 JAHID HOTEL. All Rights Reserved.</span>
          <span>Good Food. Great Taste. Beautiful Moments.</span>
        </div>
      </div>
    </footer>
  );
}
