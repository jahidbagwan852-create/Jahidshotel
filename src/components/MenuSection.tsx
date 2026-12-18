import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type DietType,
  type MenuCategory,
} from '../data/hotelData';

type DietFilter = 'all' | DietType;

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All');
  const [dietFilter, setDietFilter] = useState<DietFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === 'All' || item.category === activeCategory;
      const matchesDiet = dietFilter === 'all' || item.diet === dietFilter;
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCategory && matchesDiet && matchesSearch;
    });
  }, [activeCategory, dietFilter, searchQuery]);

  const resetFilters = () => {
    setActiveCategory('All');
    setDietFilter('all');
    setSearchQuery('');
  };

  return (
    <section id="menu" className="bg-[#f6f1e6] py-20 text-[#1d1b18] sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-[#856414] uppercase">
            Culinary Selection
          </p>
          <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] font-bold text-[#1d1b18]">
            Explore Our Food Menu
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#5c564d]">
            Freshly prepared dishes across Breakfast, Starters, Veg &amp; Non-Veg Specials, Main Course, Rice &amp; Biryani, Breads, and Beverages.
          </p>
        </div>

        {/* Search & Dietary Controls */}
        <div className="mt-10 flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:max-w-xs">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5c564d]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes, ingredients..."
              aria-label="Search menu dishes"
              className="h-11 w-full rounded-lg border border-[#1d1b18]/15 bg-white pr-9 pl-10 text-sm text-[#1d1b18] placeholder:text-[#5c564d]/70 focus:border-[#856414] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[#5c564d] hover:bg-[#f6f1e6] hover:text-[#1d1b18]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Dietary preference filter"
            className="inline-flex items-center gap-1 self-start rounded-lg border border-[#1d1b18]/12 bg-white p-1 sm:self-auto"
          >
            {(
              [
                { value: 'all', label: 'All Dishes' },
                { value: 'veg', label: 'Veg Only' },
                { value: 'non-veg', label: 'Non-Veg' },
              ] as const
            ).map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setDietFilter(option.value)}
                aria-pressed={dietFilter === option.value}
                className={`rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#856414] ${
                  dietFilter === option.value
                    ? 'bg-[#181715] text-[#f0d78c]'
                    : 'text-[#5c564d] hover:text-[#1d1b18]'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Menu Categories"
          className="mt-5 flex flex-wrap items-center gap-2"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`rounded-lg border px-4 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#856414] ${
                  isActive
                    ? 'border-[#181715] bg-[#181715] text-[#f0d78c]'
                    : 'border-[#1d1b18]/12 bg-white text-[#1d1b18] hover:border-[#856414]/60 hover:text-[#856414]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Result Summary */}
        <div className="mt-6 flex items-center justify-between border-b border-[#1d1b18]/10 pb-3 text-sm text-[#5c564d]">
          <p className="tabular-nums font-medium">
            Showing {filteredItems.length}{' '}
            {filteredItems.length === 1 ? 'dish' : 'dishes'} in{' '}
            <span className="text-[#1d1b18]">{activeCategory}</span>
          </p>
          {(activeCategory !== 'All' || dietFilter !== 'all' || searchQuery) && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-semibold text-[#856414] underline-offset-4 hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Menu Grid */}
        {filteredItems.length > 0 ? (
          <div
            aria-live="polite"
            className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredItems.map((item) => {
              const isVeg = item.diet === 'veg';
              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-xl border border-[#1d1b18]/10 bg-white p-6 transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#c8a23d]/60"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <span className="font-semibold tracking-wider text-[#856414] uppercase">
                        {item.category}
                      </span>

                      <span className="inline-flex items-center gap-1.5 font-medium text-[#5c564d]">
                        <span
                          aria-hidden="true"
                          className={`inline-flex h-3.5 w-3.5 items-center justify-center rounded-[3px] border ${
                            isVeg ? 'border-[#2e7d32]' : 'border-[#b71c1c]'
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              isVeg ? 'bg-[#2e7d32]' : 'bg-[#b71c1c]'
                            }`}
                          />
                        </span>
                        <span>{isVeg ? 'Veg' : 'Non-Veg'}</span>
                      </span>
                    </div>

                    <div className="mt-3 flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-2xl leading-tight font-bold text-[#1d1b18]">
                        {item.name}
                      </h3>
                      <span className="tabular-nums shrink-0 text-lg font-bold text-[#181715]">
                        {item.price}
                      </span>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#5c564d]">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-[#1d1b18]/10 bg-white p-12 text-center">
            <p className="font-display text-2xl font-bold text-[#1d1b18]">
              No matching dishes found
            </p>
            <p className="mt-2 text-sm text-[#5c564d]">
              Try clearing your search or selecting a different category.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 rounded-full bg-[#181715] px-6 py-2.5 text-sm font-semibold text-[#f0d78c] transition-colors hover:bg-[#23211e]"
            >
              Show All Dishes
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
