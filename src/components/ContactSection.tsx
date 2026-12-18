import { useState } from 'react';
import { Check, Clock, Copy, MapPin, Navigation, Phone } from 'lucide-react';
import { HOTEL_CONTACT } from '../data/hotelData';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(HOTEL_CONTACT.address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="bg-white py-20 text-[#1d1b18] sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-[#856414] uppercase">
            Plan Your Visit
          </p>
          <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] font-bold text-[#1d1b18]">
            Visit JAHID HOTEL
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#5c564d]">
            Join us for breakfast, lunch, or a relaxing family dinner in the heart of Natepute, Maharashtra.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-8 rounded-2xl border border-[#1d1b18]/12 bg-[#fcfaf5] p-7 sm:p-9 lg:col-span-5">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#181715] text-[#f0d78c]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-xs font-bold tracking-[0.14em] text-[#856414] uppercase">
                    Restaurant Address
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed font-medium text-[#1d1b18] sm:text-base">
                    {HOTEL_CONTACT.address}
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#856414] hover:underline"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Address copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy address
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-[#1d1b18]/10 pt-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#181715] text-[#f0d78c]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-xs font-bold tracking-[0.14em] text-[#856414] uppercase">
                    Phone Number
                  </h3>
                  <a
                    href={HOTEL_CONTACT.phoneHref}
                    className="tabular-nums mt-1 inline-block text-base font-semibold text-[#1d1b18] hover:text-[#856414]"
                  >
                    {HOTEL_CONTACT.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-[#1d1b18]/10 pt-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#181715] text-[#f0d78c]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-xs font-bold tracking-[0.14em] text-[#856414] uppercase">
                    Opening Hours
                  </h3>
                  <p className="tabular-nums mt-1 text-base font-medium text-[#1d1b18]">
                    {HOTEL_CONTACT.openingHours}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 border-t border-[#1d1b18]/10 pt-6">
              <a
                href={HOTEL_CONTACT.phoneHref}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#dfc066] px-5 py-3 text-sm font-semibold text-[#111110] whitespace-nowrap shrink-0 transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#f0d78c]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Restaurant
              </a>
              <a
                href={HOTEL_CONTACT.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#181715] px-5 py-3 text-sm font-semibold text-[#181715] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#181715] hover:text-[#f0d78c]"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Directions
              </a>
            </div>
          </div>

          <div className="min-h-[360px] overflow-hidden rounded-2xl border border-[#1d1b18]/12 bg-[#eae0cc] lg:col-span-7">
            <iframe
              title="Map showing Natepute, Maharashtra, India"
              src={HOTEL_CONTACT.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-full min-h-[360px] w-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
