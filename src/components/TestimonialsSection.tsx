import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/hotelData';

export function TestimonialsSection() {
  return (
    <section
      id="experience"
      className="bg-[#f6f1e6] py-20 text-[#1d1b18] sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-[#856414] uppercase">
            Guest Experience
          </p>
          <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] font-bold text-[#1d1b18]">
            Warm Moments With Families
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#5c564d]">
            Stories and appreciation from guests who dine with us in Natepute.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#1d1b18]/10 bg-white p-7"
            >
              <div>
                <div
                  className="flex items-center gap-1 text-[#c8a23d]"
                  aria-label={`${item.rating} out of 5 stars`}
                >
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="mt-4 text-sm leading-relaxed text-[#1d1b18] italic sm:text-base">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-6 border-t border-[#1d1b18]/10 pt-4">
                <p className="text-sm font-semibold text-[#1d1b18]">
                  {item.author}
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#856414]">
                  {item.role}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
