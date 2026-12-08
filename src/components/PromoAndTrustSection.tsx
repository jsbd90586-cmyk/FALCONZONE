import React from 'react';
import { HERO_LOOKBOOK_IMAGE } from '../data/products';
import { Category } from '../types';

export type TrustTopic = 'cod' | 'reviews' | 'bd' | 'returns' | 'shipping';

interface PromoAndTrustSectionProps {
  selectedCategory: Category;
  blackFridayActive: boolean;
  onSelectCategory: (category: Category) => void;
  onActivateBlackFriday: () => void;
  onOpenTrustDetail: (topic: TrustTopic) => void;
}

const CATEGORY_TILES: {
  category: Exclude<Category, 'All'>;
  label: string;
  thumb: string;
  alignTop?: boolean;
}[] = [
  {
    category: 'Panjabi',
    label: 'Panjabi',
    thumb: '/src/assets/images/product_kurta_ivory_1796737295908.jpg',
  },
  {
    category: 'Trendy Trouser',
    label: 'Trendy Trouser',
    thumb: '/src/assets/images/prod_trouser_collection_1796738186912.jpg',
  },
  {
    category: 'POLO & T-SHIRT',
    label: 'POLO & T-SHIRT',
    thumb: '/src/assets/images/prod_stripe_shirt_1796738186594.jpg',
    alignTop: true,
  },
  {
    category: 'Katua',
    label: 'Katua',
    thumb: '/src/assets/images/product_katua_olive_1796737294277.jpg',
  },
  {
    category: 'Winter Jacket',
    label: 'Winter Jacket',
    thumb: '/src/assets/images/product_jacket_black_1796737296518.jpg',
  },
  {
    category: 'Watches',
    label: 'Watches',
    thumb: '/src/assets/images/prod_watch_forsining_1796738187429.jpg',
  },
];

export const PromoAndTrustSection: React.FC<PromoAndTrustSectionProps> = ({
  selectedCategory,
  blackFridayActive,
  onSelectCategory,
  onActivateBlackFriday,
  onOpenTrustDetail,
}) => {
  const jumpToCategory = (cat: Category) => {
    onSelectCategory(cat);
    const el = document.querySelector('#mens-fashion');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="top" className="mx-auto max-w-6xl space-y-6 px-3 pt-3 sm:px-4">
      {/* 1. FLASH SALE WATCH BANNER with Real Watch Macro Photo */}
      <div
        onClick={() => jumpToCategory('Watches')}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') jumpToCategory('Watches');
        }}
        className="group relative grid cursor-pointer grid-cols-12 items-center overflow-hidden bg-gradient-to-r from-[#27272A] via-[#71717A] to-[#09090B] text-white shadow-sm"
      >
        <div className="col-span-4 flex items-center justify-center p-2 sm:p-4">
          <div className="relative h-24 w-full overflow-hidden border border-white/25 bg-black sm:h-32 sm:max-w-[170px]">
            <img
              src="/src/assets/images/prod_watch_forsining_1796738187429.jpg"
              alt="Forsining Automatic Watch"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <span className="absolute top-1 left-1.5 bg-black/70 px-1.5 py-0.5 text-[8px] font-semibold tracking-widest text-white uppercase">
              FORSINING WATCH
            </span>
          </div>
        </div>

        <div className="col-span-4 flex flex-col items-center justify-center py-3 text-center">
          <span className="bg-[#DC2626] px-2 py-0.5 text-[10px] font-extrabold tracking-wider uppercase text-white">
            FLASH SALE
          </span>
          <div className="mt-1.5 flex items-center gap-2">
            <div className="flex h-11 w-11 items-center justify-center bg-white font-display text-2xl font-black text-[#111111] shadow-md sm:h-14 sm:w-14 sm:text-3xl">
              15
            </div>
            <div className="text-left leading-none">
              <p className="bg-[#18181B] px-1.5 py-0.5 text-xs font-extrabold tracking-wider text-white sm:text-sm">
                DAYS
              </p>
              <p className="mt-0.5 bg-[#18181B] px-1.5 py-0.5 text-xs font-extrabold tracking-wider text-white sm:text-sm">
                TO GO
              </p>
            </div>
          </div>
          <span className="mt-2 bg-[#B91C1C] px-3 py-0.5 text-[10px] font-bold tracking-wider uppercase text-white transition-transform group-hover:scale-105">
            SHOP NOW
          </span>
        </div>

        <div className="col-span-4 h-28 overflow-hidden bg-black sm:h-40">
          <img
            src="/src/assets/images/prod_watch_forsining_1796738187429.jpg"
            alt="Skeleton Steel Watch"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </div>

      {/* 2. 5 INTERACTIVE TRUST BADGES GRID */}
      <div className="grid grid-cols-2 gap-y-4 gap-x-3 py-1 sm:grid-cols-5">
        <button
          type="button"
          onClick={() => onOpenTrustDetail('cod')}
          className="flex flex-col items-center rounded-lg border border-transparent p-2.5 text-center transition-all hover:border-black/10 hover:bg-[#F9FAFB] active:scale-[0.98] cursor-pointer"
        >
          <svg viewBox="0 0 64 64" className="h-12 w-12">
            <rect x="20" y="24" width="24" height="20" rx="2" fill="#F59E0B" />
            <rect x="16" y="10" width="26" height="14" rx="2" fill="#10B981" />
            <circle cx="29" cy="17" r="3.5" fill="#ECFDF5" />
            <path d="M8 38 C14 34, 22 36, 26 42 L14 50 Z" fill="#FBBF24" />
            <path d="M56 20 C50 24, 42 22, 38 16 L50 8 Z" fill="#FBBF24" />
          </svg>
          <span className="mt-2 text-xs font-medium leading-tight text-[#18181B] sm:text-sm">
            Cash on<br />Delivery
          </span>
        </button>

        <button
          type="button"
          onClick={() => onOpenTrustDetail('reviews')}
          className="flex flex-col items-center rounded-lg border border-transparent p-2.5 text-center transition-all hover:border-black/10 hover:bg-[#F9FAFB] active:scale-[0.98] cursor-pointer"
        >
          <svg viewBox="0 0 64 64" className="h-12 w-12">
            <circle cx="32" cy="32" r="21" fill="#FDE047" stroke="#111111" strokeWidth="2.5" />
            <path d="M21 27 Q24 23 27 27" fill="none" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M37 27 Q40 23 43 27" fill="none" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M23 36 Q32 45 41 36" fill="none" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M47 11 C49 7, 55 8, 55 13 C55 17, 47 21, 47 21 C47 21, 39 17, 39 13 C39 8, 45 7, 47 11 Z" fill="#EF4444" stroke="#111111" strokeWidth="1.5" />
            <path d="M16 42 C18 39, 22 40, 22 43 C22 46, 16 49, 16 49 C16 49, 10 46, 10 43 C10 40, 14 39, 16 42 Z" fill="#EF4444" stroke="#111111" strokeWidth="1.5" />
          </svg>
          <span className="mt-2 text-xs font-medium leading-tight text-[#18181B] sm:text-sm">
            10000+<br />Happy Customer
          </span>
        </button>

        <button
          type="button"
          onClick={() => onOpenTrustDetail('bd')}
          className="flex flex-col items-center rounded-lg border border-transparent p-2.5 text-center transition-all hover:border-black/10 hover:bg-[#F9FAFB] active:scale-[0.98] cursor-pointer"
        >
          <svg viewBox="0 0 64 64" className="h-12 w-12">
            <circle cx="32" cy="32" r="22" fill="#006A4E" />
            <circle cx="30" cy="32" r="9.5" fill="#F42A41" />
          </svg>
          <span className="mt-2 text-xs font-medium leading-tight text-[#18181B] sm:text-sm">
            Made in<br />Bangladesh
          </span>
        </button>

        <button
          type="button"
          onClick={() => onOpenTrustDetail('returns')}
          className="flex flex-col items-center rounded-lg border border-transparent p-2.5 text-center transition-all hover:border-black/10 hover:bg-[#F9FAFB] active:scale-[0.98] cursor-pointer"
        >
          <svg viewBox="0 0 64 64" className="h-12 w-12">
            <rect x="14" y="16" width="36" height="32" rx="3" fill="#F59E0B" />
            <rect x="27" y="16" width="10" height="10" fill="#FDE68A" />
            <path d="M42 36 C42 28, 30 26, 24 30 L24 24 L15 33 L24 42 L24 36 C29 33, 36 35, 38 40 Z" fill="#10B981" />
          </svg>
          <span className="mt-2 text-xs font-medium leading-tight text-[#18181B] sm:text-sm">
            Easy Return<br />&amp; Exchange
          </span>
        </button>

        <button
          type="button"
          onClick={() => onOpenTrustDetail('shipping')}
          className="col-span-2 flex flex-col items-center rounded-lg border border-transparent p-2.5 text-center transition-all hover:border-black/10 hover:bg-[#F9FAFB] active:scale-[0.98] sm:col-span-1 cursor-pointer"
        >
          <svg viewBox="0 0 64 64" className="h-12 w-12">
            <rect x="24" y="12" width="14" height="16" fill="#F43F5E" stroke="#111111" strokeWidth="1.5" />
            <rect x="36" y="16" width="12" height="14" fill="#F59E0B" stroke="#111111" strokeWidth="1.5" />
            <path d="M12 18 L20 18 L26 42 L50 42 L54 24 L22 24" fill="none" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="28" cy="50" r="3.5" fill="#111111" />
            <circle cx="46" cy="50" r="3.5" fill="#111111" />
          </svg>
          <span className="mt-2 text-xs font-medium leading-tight text-[#18181B] sm:text-sm">
            Free<br />Shipping
          </span>
        </button>
      </div>

      {/* 3. BLACK FRIDAY 33% DISCOUNT RED BANNER (Interactive Deal Filter) */}
      <button
        type="button"
        onClick={onActivateBlackFriday}
        className={`relative flex w-full cursor-pointer items-center justify-between gap-2 overflow-hidden bg-gradient-to-r from-[#EF4444] via-[#DC2626] to-[#B91C1C] px-4 py-5 text-left text-white shadow-sm transition-transform active:scale-[0.99] sm:px-10 sm:py-7 ${
          blackFridayActive ? 'ring-2 ring-[#111111] ring-offset-2' : ''
        }`}
      >
        <div className="relative z-10 shrink-0">
          <p className="font-display text-2xl leading-[0.9] font-black tracking-tight uppercase sm:text-5xl">
            BLACK<br />FRIDAY
          </p>
        </div>

        <svg
          viewBox="0 0 80 90"
          className="h-16 w-16 shrink-0 -rotate-12 opacity-90 drop-shadow-lg sm:h-24 sm:w-24"
        >
          <path d="M26 24 C26 10, 54 10, 54 24" fill="none" stroke="#FFFFFF" strokeWidth="3.5" />
          <polygon points="14,24 66,24 72,82 8,82" fill="#27272A" />
          <polygon points="60,24 66,24 72,82 64,82" fill="#111111" />
        </svg>

        <div className="relative z-10 text-right">
          <p className="text-[10px] font-medium text-white/95 sm:text-xs">
            The entire store with
          </p>
          <p className="mt-1 inline-block bg-[#111111] px-2 py-0.5 text-[11px] font-bold text-white sm:px-2.5 sm:py-1 sm:text-sm">
            33% discount throughout
          </p>
          <div className="mt-1 flex items-center justify-end gap-1.5">
            <span className="bg-[#111111] px-2 py-0.5 text-[11px] font-bold text-white sm:px-2.5 sm:text-sm">
              This month
            </span>
          </div>
        </div>
      </button>

      {/* 4. SUMMER OUT FIT / PREMIUM KATUA 4-PANEL REAL PHOTO BANNER */}
      <div
        onClick={() => jumpToCategory('Katua')}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') jumpToCategory('Katua');
        }}
        className="relative grid cursor-pointer grid-cols-4 overflow-hidden border border-black/10 bg-[#F4F4F5]"
      >
        {[
          {
            src: '/src/assets/images/product_katua_olive_1796737294277.jpg',
            alt: 'Olive Slub Katua',
            top: false,
          },
          {
            src: HERO_LOOKBOOK_IMAGE,
            alt: 'Charcoal Mandarin Katua',
            top: true,
          },
          {
            src: '/src/assets/images/product_shirt_denim_1796737295048.jpg',
            alt: 'Slate Casual Wear',
            top: false,
          },
          {
            src: '/src/assets/images/product_kurta_ivory_1796737295908.jpg',
            alt: 'Ivory Kurta',
            top: false,
          },
        ].map((panel) => (
          <div
            key={panel.alt}
            className="h-36 overflow-hidden border-r border-black/10 last:border-r-0 sm:h-52"
          >
            <img
              src={panel.src}
              alt={panel.alt}
              referrerPolicy="no-referrer"
              className={`h-full w-full object-cover ${
                panel.top ? 'object-top' : 'object-center'
              }`}
            />
          </div>
        ))}

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="bg-black/65 px-5 py-2.5 text-center backdrop-blur-[1px] sm:px-10 sm:py-3">
            <p className="font-display text-lg font-extrabold tracking-[0.18em] text-white uppercase sm:text-2xl">
              SUMMER OUT FIT
            </p>
            <p className="font-display mt-0.5 text-sm font-bold tracking-[0.22em] text-white/95 uppercase sm:text-lg">
              PREMIUM KATUA
            </p>
          </div>
        </div>
      </div>

      {/* 5. "90s. CLASSIC." EDITORIAL BANNER */}
      <div
        onClick={() => jumpToCategory('Panjabi')}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') jumpToCategory('Panjabi');
        }}
        className="grid cursor-pointer grid-cols-12 items-center border-y border-black/20 bg-[#D4D4D4] px-3 py-4 sm:px-6 sm:py-6"
      >
        <div className="col-span-5 flex flex-col justify-center pr-2">
          <div className="flex items-center gap-3">
            <p className="font-display text-2xl leading-none font-medium tracking-tight text-[#111111] sm:text-4xl">
              90s.<br />CLASSIC.
            </p>
            <svg viewBox="0 0 48 48" className="h-8 w-8 shrink-0 text-[#111111] sm:h-10 sm:w-10">
              {Array.from({ length: 12 }).map((_, i) => (
                <line
                  key={i}
                  x1="24"
                  y1="4"
                  x2="24"
                  y2="44"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  transform={`rotate(${i * 15} 24 24)`}
                />
              ))}
            </svg>
          </div>
        </div>

        <div className="col-span-7 grid grid-cols-3 gap-1.5 sm:gap-2.5">
          <div className="h-24 overflow-hidden bg-[#18181B] sm:h-36">
            <img
              src={HERO_LOOKBOOK_IMAGE}
              alt="90s Classic Black Panjabi Look"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div className="h-24 overflow-hidden bg-[#F5F3EE] sm:h-36">
            <img
              src="/src/assets/images/product_kurta_ivory_1796737295908.jpg"
              alt="90s Classic Ivory Kurta"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="h-24 overflow-hidden bg-[#1D2942] sm:h-36">
            <img
              src="/src/assets/images/product_panjabi_navy_1796737294519.jpg"
              alt="90s Classic Navy Panjabi"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* 6. CATEGORIES STRIP */}
      <section aria-label="Product Categories" className="pt-2">
        <h2 className="text-center font-display text-lg font-semibold text-[#111111] sm:text-xl">
          Categories
        </h2>

        <div className="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-6 sm:gap-3.5">
          {CATEGORY_TILES.map((tile) => {
            const isActive = selectedCategory === tile.category;
            return (
              <button
                key={tile.category}
                type="button"
                onClick={() =>
                  jumpToCategory(isActive ? 'All' : tile.category)
                }
                className={`flex flex-col items-center rounded-lg border bg-white p-2.5 text-center shadow-[0_4px_14px_rgba(0,0,0,0.06)] transition-all hover:-translate-y-0.5 cursor-pointer ${
                  isActive
                    ? 'border-[#111111] ring-1 ring-[#111111]'
                    : 'border-black/8'
                }`}
              >
                <div className="h-14 w-14 overflow-hidden bg-[#F4F4F5] sm:h-16 sm:w-16">
                  <img
                    src={tile.thumb}
                    alt={tile.label}
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover ${
                      tile.alignTop ? 'object-top' : 'object-center'
                    }`}
                  />
                </div>
                <span className="mt-2 truncate w-full text-xs font-medium text-[#18181B]">
                  {tile.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
