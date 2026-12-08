import React, { useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { Category } from '../types';

interface StoreHeaderProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  onSearchSubmit: () => void;
  onSelectCategory: (category: Category) => void;
  onOpenModal: (modal: 'tracking' | 'about' | 'contact') => void;
}

const DRAWER_CATEGORIES: Category[] = [
  'All',
  'Panjabi',
  'Trendy Trouser',
  'POLO & T-SHIRT',
  'Katua',
  'Winter Jacket',
  'Watches',
];

export const StoreHeader: React.FC<StoreHeaderProps> = ({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onSelectCategory,
  onOpenModal,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleCategoryPick = (cat: Category) => {
    setDrawerOpen(false);
    onSelectCategory(cat);
    const el = document.querySelector('#mens-fashion');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSearchFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-black/10 bg-white">
        {/* Top Utility Links Strip matching screenshot */}
        <div className="border-b border-black/8 bg-white py-1.5">
          <div className="mx-auto flex max-w-6xl items-center justify-center gap-6 px-4 text-xs font-medium text-[#27272A]">
            <button
              type="button"
              onClick={() => onOpenModal('tracking')}
              className="hover:underline underline-offset-4 cursor-pointer"
            >
              Order Tracking
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('about')}
              className="hover:underline underline-offset-4 cursor-pointer"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('contact')}
              className="hover:underline underline-offset-4 cursor-pointer"
            >
              Contact
            </button>
          </div>
        </div>

        {/* Main 3-Zone Header: Menu | FALCONZONE™ | Social */}
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open category menu"
            className="flex h-10 w-10 items-center justify-center text-[#18181B] hover:bg-[#F4F4F5] cursor-pointer"
          >
            <Menu className="h-6 w-6 stroke-[2]" />
          </button>

          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onSelectCategory('All');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="select-none font-serif text-xl font-black tracking-[0.06em] text-[#111111] whitespace-nowrap sm:text-2xl"
          >
            FALCONZONE<sup className="ml-0.5 text-[10px] font-bold">™</sup>
          </a>

          <button
            type="button"
            onClick={() => onOpenModal('contact')}
            aria-label="Falconzone Facebook Page & Contact"
            className="flex h-9 w-9 items-center justify-center rounded-full transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1877F2] cursor-pointer"
          >
            <svg viewBox="0 0 40 40" className="h-8 w-8 shadow-xs rounded-full" aria-hidden="true">
              <circle cx="20" cy="20" r="20" fill="#1877F2" />
              <path
                d="M22.2 31.5V21.2h3.4l.5-4h-3.9v-2.6c0-1.1.3-1.9 1.9-1.9h2.1V9.1c-.4-.1-1.6-.2-3-.2-3 0-5 1.8-5 5.2v3.1h-3.4v4h3.4v10.3h4z"
                fill="#FFFFFF"
              />
            </svg>
          </button>
        </div>

        {/* Full-width Search Bar matching screenshot */}
        <div className="mx-auto max-w-6xl px-4 pb-3">
          <form onSubmit={handleSearchFormSubmit} className="flex h-11 w-full">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Looking for something?"
              aria-label="Looking for something?"
              className="h-full flex-1 border border-black/20 bg-white px-3.5 text-sm text-[#18181B] placeholder:text-[#71717A] focus:border-[#111111] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Search store"
              className="flex h-full w-12 shrink-0 items-center justify-center bg-[#09090B] text-white transition-colors hover:bg-[#27272A] cursor-pointer"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>
        </div>
      </header>

      {/* Left Slide-Over Menu Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-black/50 backdrop-blur-xs"
          onClick={() => setDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Categories Navigation"
        >
          <div
            className="flex h-full w-72 flex-col bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex h-14 items-center justify-between border-b border-black/10 px-5">
              <span className="font-serif text-base font-black tracking-wider text-[#111111]">
                FALCONZONE™
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                className="flex h-9 w-9 items-center justify-center text-[#52525B] hover:text-[#111111] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-4 py-4">
              <p className="px-2 pb-2 text-[11px] font-bold tracking-wider uppercase text-[#71717A]">
                Categories
              </p>
              <ul className="space-y-1">
                {DRAWER_CATEGORIES.map((cat) => (
                  <li key={cat}>
                    <button
                      type="button"
                      onClick={() => handleCategoryPick(cat)}
                      className="flex w-full items-center justify-between px-3 py-2.5 text-left text-sm font-medium text-[#18181B] hover:bg-[#F4F4F5] cursor-pointer"
                    >
                      <span>{cat === 'All' ? "All Men's Fashion" : cat}</span>
                    </button>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-black/10 pt-4">
                <p className="px-2 pb-2 text-[11px] font-bold tracking-wider uppercase text-[#71717A]">
                  Support &amp; Info
                </p>
                <ul className="space-y-1 text-sm font-medium text-[#3F3F46]">
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setDrawerOpen(false);
                        onOpenModal('tracking');
                      }}
                      className="w-full px-3 py-2 text-left hover:bg-[#F4F4F5] cursor-pointer"
                    >
                      Order Tracking
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setDrawerOpen(false);
                        onOpenModal('about');
                      }}
                      className="w-full px-3 py-2 text-left hover:bg-[#F4F4F5] cursor-pointer"
                    >
                      About Falconzone
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setDrawerOpen(false);
                        onOpenModal('contact');
                      }}
                      className="w-full px-3 py-2 text-left hover:bg-[#F4F4F5] cursor-pointer"
                    >
                      Contact &amp; Showroom
                    </button>
                  </li>
                </ul>
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  );
};
