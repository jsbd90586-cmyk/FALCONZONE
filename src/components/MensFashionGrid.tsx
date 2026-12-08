import React from 'react';
import { Heart, List, ShoppingBag, Star } from 'lucide-react';
import { Category, Product } from '../types';
import { ProductVisual } from './ProductVisual';

interface MensFashionGridProps {
  products: Product[];
  selectedCategory: Category;
  searchQuery: string;
  blackFridayActive: boolean;
  wishlistIds: string[];
  onResetFilters: () => void;
  onToggleWishlist: (productId: string) => void;
  onSelectProduct: (product: Product) => void;
  onOrderNow: (product: Product) => void;
  onQuickAddToBag: (product: Product) => void;
}

export const MensFashionGrid: React.FC<MensFashionGridProps> = ({
  products,
  selectedCategory,
  searchQuery,
  blackFridayActive,
  wishlistIds,
  onResetFilters,
  onToggleWishlist,
  onSelectProduct,
  onOrderNow,
  onQuickAddToBag,
}) => {
  const headingText = blackFridayActive
    ? 'Black Friday Deals — Up to 48% Off'
    : selectedCategory === 'All'
      ? "Men's Fashion"
      : selectedCategory;

  return (
    <section
      id="mens-fashion"
      className="mx-auto max-w-6xl px-3 pt-6 pb-8 sm:px-4"
    >
      {/* Section Header */}
      <div className="border-t border-black/10 pt-5 pb-5">
        <div className="flex items-center justify-center gap-2">
          <h2 className="font-display text-center text-lg font-semibold text-[#111111] sm:text-xl">
            {headingText}
          </h2>
          <List className="h-5 w-5 shrink-0 text-[#111111]" />
        </div>

        {(selectedCategory !== 'All' ||
          searchQuery.trim() !== '' ||
          blackFridayActive) && (
          <div className="mt-2 flex items-center justify-center gap-3 text-xs text-[#52525B]">
            <span>
              Showing {products.length} item{products.length === 1 ? '' : 's'}
              {searchQuery.trim() ? ` for "${searchQuery.trim()}"` : ''}
            </span>
            <button
              type="button"
              onClick={onResetFilters}
              className="font-semibold text-[#B91C1C] underline underline-offset-4 cursor-pointer"
            >
              Show All
            </button>
          </div>
        )}
      </div>

      {/* Elevated Boutique Product Card Grid */}
      {products.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => {
            const isWished = wishlistIds.includes(product.id);
            return (
              <article
                key={product.id}
                className="group flex flex-col rounded-2xl border border-black/8 bg-white p-2.5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(24,24,27,0.09)] sm:p-3"
              >
                {/* Tall Editorial Image Stage */}
                <div
                  onClick={() => onSelectProduct(product)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProduct(product);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`View ${product.name}`}
                  className="relative aspect-[4/4.4] w-full cursor-pointer overflow-hidden rounded-xl bg-[#F4F4F5]"
                >
                  <ProductVisual
                    image={product.image}
                    visualStyle={product.visualStyle}
                    name={product.name}
                    colorHex={product.colorHex}
                    id={product.id}
                  />

                  {/* Subtle bottom scrim for legibility */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/55 via-black/20 to-transparent" />

                  {/* Top-Left Crimson Discount Ribbon */}
                  {product.discountPercent && (
                    <span className="absolute top-2 left-2 rounded-lg bg-[#B91C1C] px-2 py-0.5 text-[11px] font-bold text-white shadow-xs tabular-nums">
                      -{product.discountPercent}%
                    </span>
                  )}

                  {/* Top-Right Frosted Wishlist Button */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWishlist(product.id);
                    }}
                    aria-label={
                      isWished
                        ? `Remove ${product.name} from wishlist`
                        : `Add ${product.name} to wishlist`
                    }
                    className="absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-[#18181B] shadow-xs backdrop-blur-md transition-transform hover:scale-105 hover:bg-white cursor-pointer"
                  >
                    <Heart
                      className={`h-4 w-4 ${
                        isWished ? 'fill-[#B91C1C] text-[#B91C1C]' : ''
                      }`}
                    />
                  </button>

                  {/* Bottom Color + Rating Strip inside Image Stage */}
                  <div className="pointer-events-none absolute right-2 bottom-2 left-2 flex items-center justify-between gap-2 text-white">
                    <span className="inline-flex items-center gap-1.5 truncate text-[11px] font-medium drop-shadow-xs">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full border border-white/80"
                        style={{ backgroundColor: product.colorHex }}
                      />
                      <span className="truncate">{product.colorName}</span>
                    </span>

                    {product.rating && (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-black/55 px-1.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-xs tabular-nums">
                        <Star className="h-2.5 w-2.5 fill-[#FACC15] text-[#FACC15]" />
                        <span>{product.rating}</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Structured Product Content */}
                <div className="mt-3 flex flex-1 flex-col justify-between px-0.5">
                  <div>
                    <p className="truncate text-[10px] font-semibold tracking-wider uppercase text-[#71717A]">
                      {product.category} · {product.fabric}
                    </p>

                    <h3 className="mt-1 min-h-[36px]">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        title={product.name}
                        className="line-clamp-2 text-left text-[13px] leading-snug font-semibold text-[#111111] transition-colors hover:text-[#B91C1C] sm:text-sm cursor-pointer"
                      >
                        {product.name}
                      </button>
                    </h3>
                  </div>

                  {/* Price & Quick Bag Row + Sleek Rounded Order Now */}
                  <div className="mt-2.5 border-t border-black/8 pt-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex flex-wrap items-baseline gap-1.5 tabular-nums">
                        <span className="font-display text-base font-bold text-[#111111]">
                          ৳{product.price}
                        </span>
                        {product.originalPrice && (
                          <span className="text-[11px] text-[#9CA3AF] line-through">
                            ৳{product.originalPrice}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onQuickAddToBag(product);
                        }}
                        aria-label={`Add ${product.name} to bag`}
                        title="Add to Bag"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-black/15 bg-[#F9FAFB] text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-white cursor-pointer"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOrderNow(product)}
                      className="mt-2 flex h-9 w-full items-center justify-center rounded-xl bg-[#111111] text-xs font-semibold text-white transition-colors hover:bg-[#B91C1C] cursor-pointer"
                    >
                      Order Now
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-black/10 bg-white px-6 py-12 text-center">
          <p className="font-display text-base font-semibold text-[#111111]">
            No matching products found
          </p>
          <p className="mt-1 text-xs text-[#71717A]">
            Try searching for Katua, Panjabi, Jacket, Sweater, or Watch.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-4 h-9 rounded-xl bg-[#111111] px-5 text-xs font-semibold text-white cursor-pointer"
          >
            View All Products
          </button>
        </div>
      )}
    </section>
  );
};
