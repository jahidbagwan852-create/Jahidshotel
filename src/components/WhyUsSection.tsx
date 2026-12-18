import { WHY_US_PILLARS } from '../data/hotelData';

export function WhyUsSection() {
  return (
    <section id="why-us" className="bg-white py-20 text-[#1d1b18] sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-[#856414] uppercase">
            The JAHID HOTEL Promise
          </p>
          <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] font-bold text-[#1d1b18]">
            Why Visit JAHID HOTEL?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#5c564d]">
            Every visit is designed around comfort, warm service, and memorable flavors for families and travelers alike.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_US_PILLARS.map((pillar) => (
            <article
              key={pillar.number}
              className="border-t border-[#1d1b18]/15 pt-6"
            >
              <span className="tabular-nums font-display text-2xl font-bold text-[#856414]">
                {pillar.number}.
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#1d1b18]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5c564d]">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
