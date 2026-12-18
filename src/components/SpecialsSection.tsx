import { SPECIAL_DISHES } from '../data/hotelData';
import { ResilientImage } from './ResilientImage';

export function SpecialsSection() {
  return (
    <section id="specials" className="bg-[#181715] py-20 text-[#f9f6ef] sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-[#dfc066] uppercase">
            Chef&apos;s Selection
          </p>
          <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] font-bold text-white">
            Our Special Dishes
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#c8c1b4]">
            Crafted to showcase rich aroma, balanced spices, and comforting presentation for family gatherings and celebrations.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {SPECIAL_DISHES.map((dish) => (
            <article
              key={dish.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#c8a23d]/25 bg-[#111110] transition-transform duration-200 hover:-translate-y-1 hover:border-[#dfc066]/60"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#23211e]">
                <ResilientImage
                  src={dish.image}
                  alt={dish.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-3 text-xs font-semibold tracking-wider uppercase">
                  <span className="text-[#dfc066]">{dish.tag}</span>
                  <span className="text-[#c8c1b4]">
                    {dish.diet === 'veg' ? 'Veg' : 'Non-Veg'}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-2xl leading-snug font-bold text-white">
                  {dish.name}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#c8c1b4]">
                  {dish.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-[#c8a23d]/15 pt-4">
                  <span className="text-xs font-medium tracking-wide text-[#c8c1b4]">
                    JAHID HOTEL Signature
                  </span>
                  <span className="tabular-nums text-lg font-bold text-[#f0d78c]">
                    {dish.price}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
