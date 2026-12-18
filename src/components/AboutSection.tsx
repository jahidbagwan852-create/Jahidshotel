import { IMAGES } from '../data/hotelData';
import { ResilientImage } from './ResilientImage';

const HIGHLIGHTS = [
  {
    title: 'Family-Friendly Atmosphere',
    detail: 'Spacious seating designed for parents, elders, and children.',
  },
  {
    title: 'Delicious Food',
    detail: 'Authentic Maharashtrian & North Indian classics cooked fresh.',
  },
  {
    title: 'Quality Ingredients',
    detail: 'Hand-picked spices, fresh produce, and pure cooking oils.',
  },
  {
    title: 'Friendly Hospitality',
    detail: 'Prompt, polite table service that makes every visit easy.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 text-[#1d1b18] sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-2xl border border-[#1d1b18]/10 bg-[#181715]">
              <ResilientImage
                src={IMAGES.aboutInterior}
                alt="Warm family dining hall at JAHID HOTEL in Natepute"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111110]/90 via-[#111110]/55 to-transparent p-6">
                <p className="font-display text-xl font-bold text-[#f0d78c]">
                  JAHID HOTEL
                </p>
                <p className="text-xs font-medium tracking-wide text-[#f9f6ef]/85">
                  Family Dining · Natepute, Maharashtra
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.2em] text-[#856414] uppercase">
              Our Story
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] font-bold text-[#1d1b18]">
              About Our Restaurant
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#5c564d] sm:text-lg">
              JAHID HOTEL is a family restaurant located in Natepute, Maharashtra. We welcome guests to enjoy delicious food in a comfortable and friendly atmosphere. Our goal is to make every dining experience memorable.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-5 border-t border-[#1d1b18]/10 pt-7 sm:grid-cols-2">
              {HIGHLIGHTS.map((item) => (
                <div key={item.title}>
                  <h3 className="text-base font-semibold text-[#1d1b18]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#5c564d]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
