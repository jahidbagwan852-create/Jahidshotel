import { ArrowRight, ChevronDown } from 'lucide-react';
import { IMAGES } from '../data/hotelData';
import { ResilientImage } from './ResilientImage';

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#111110] pt-[96px] pb-20 text-[#f9f6ef] sm:min-h-screen"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <ResilientImage
          src={IMAGES.heroDining}
          alt="Family dining spread at JAHID HOTEL in Natepute"
          loading="eager"
          className="h-full w-full scale-[1.03] object-cover brightness-[0.52] contrast-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#111110]/85 via-[#111110]/55 to-[#111110]/95" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="mb-5 text-xs font-semibold tracking-[0.22em] text-[#dfc066] uppercase">
            Natepute, Maharashtra · Family Restaurant
          </p>

          <h1 className="font-display text-[clamp(2.75rem,6vw,4.75rem)] leading-[1.05] font-bold tracking-tight text-white">
            Welcome to <span className="text-[#dfc066]">JAHID HOTEL</span>
          </h1>

          <p className="mt-4 font-display text-[clamp(1.35rem,2.6vw,1.95rem)] font-medium italic text-[#f0d78c]">
            Good Food. Great Taste. Beautiful Moments.
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#f9f6ef]/88 sm:text-lg">
            Discover delicious food, warm hospitality and a comfortable dining experience for the whole family.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-5">
            <a
              href="#menu"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#dfc066] px-7 py-3.5 text-sm font-semibold text-[#111110] whitespace-nowrap shrink-0 shadow-lg shadow-[#c8a23d]/20 transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#f0d78c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#dfc066] sm:text-base"
            >
              Explore Our Menu
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#dfc066]/60 bg-[#111110]/40 px-7 py-3.5 text-sm font-semibold text-[#f9f6ef] whitespace-nowrap shrink-0 backdrop-blur-sm transition-colors duration-150 hover:border-[#f0d78c] hover:bg-[#dfc066]/15 hover:text-[#f0d78c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#dfc066] sm:text-base"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About Our Restaurant"
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 text-[11px] font-medium tracking-[0.2em] text-[#dfc066]/80 uppercase transition-colors hover:text-[#f0d78c] sm:flex"
      >
        <span>Scroll</span>
        <ChevronDown className="h-4 w-4" aria-hidden="true" />
      </a>
    </section>
  );
}
