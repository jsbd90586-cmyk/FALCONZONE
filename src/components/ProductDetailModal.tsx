import React, { useEffect, useState } from 'react';
import { Check, Minus, Plus, Ruler, ShoppingBag, X } from 'lucide-react';
import { SIZE_CHART } from '../data/products';
import { Product, SizeOption } from '../types';
import { ProductVisual } from './ProductVisual';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: SizeOption, quantity: number) => void;
  onBuyNow: (product: Product, size: SizeOption, quantity: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onBuyNow,
}) => {
  const [selectedSize, setSelectedSize] = useState<SizeOption>('L');
  const [quantity, setQuantity] = useState(1);
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes.includes('L') ? 'L' : product.sizes[0]);
      setQuantity(1);
      setShowSizeGuide(false);
    }
  }, [product]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && product) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const savings =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) * 100
        )
      : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 backdrop-blur-xs sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center border border-black/10 bg-white/95 text-[#18181B] transition-colors hover:bg-[#18181B] hover:text-white cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Gallery Module */}
          <div className="bg-[#F0EFEA] md:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden md:h-full md:aspect-auto">
              <ProductVisual
                image={product.image}
                visualStyle={product.visualStyle}
                name={product.name}
                colorHex={product.colorHex}
                id={product.id}
              />
            </div>
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#71717A]">
                <span>{product.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{product.sku}</span>
              </div>

              <h2
                id="pdp-modal-title"
                className="font-display mt-2 text-2xl font-bold tracking-tight text-[#18181B] text-balance"
              >
                {product.name}
              </h2>

              {/* Price Row */}
              <div className="mt-3 flex flex-wrap items-baseline gap-3 tabular-nums">
                <span className="font-display text-2xl font-bold text-[#18181B]">
                  ৳{product.price.toLocaleString()}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-[#A1A1AA] line-through">
                    ৳{product.originalPrice.toLocaleString()}
                  </span>
                )}
                {savings > 0 && (
                  <span className="text-xs font-semibold text-[#B91C1C]">
                    Save {savings}%
                  </span>
                )}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#52525B]">
                {product.description}
              </p>

              {/* Highlights */}
              <ul className="mt-4 space-y-1.5 border-y border-black/10 py-4 text-xs text-[#3F3F46]">
                {product.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15803D]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Size Selector */}
              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-wider uppercase text-[#18181B]">
                    Select Size: {selectedSize}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowSizeGuide((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#52525B] underline underline-offset-4 hover:text-[#18181B] cursor-pointer"
                  >
                    <Ruler className="h-3.5 w-3.5" />
                    <span>{showSizeGuide ? 'Hide Size Guide' : 'Size Guide (in)'}</span>
                  </button>
                </div>

                <div className="mt-2.5 grid grid-cols-4 gap-2">
                  {product.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`h-10 border text-sm font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'border-[#18181B] bg-[#18181B] text-white'
                            : 'border-black/15 bg-white text-[#18181B] hover:border-black/40'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>

                {showSizeGuide && (
                  <div className="mt-3 border border-black/10 bg-[#F7F6F3] p-3">
                    <table className="w-full text-left text-xs tabular-nums">
                      <thead>
                        <tr className="border-b border-black/10 text-[#71717A]">
                          <th className="pb-1.5 font-medium">Size</th>
                          <th className="pb-1.5 font-medium">Chest</th>
                          <th className="pb-1.5 font-medium">Length</th>
                          <th className="pb-1.5 font-medium">Shoulder</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-black/5 text-[#18181B]">
                        {SIZE_CHART.map((row) => (
                          <tr key={row.size}>
                            <td className="py-1.5 font-semibold">{row.size}</td>
                            <td className="py-1.5">{row.chest}</td>
                            <td className="py-1.5">{row.length}</td>
                            <td className="py-1.5">{row.shoulder}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Quantity Stepper */}
              <div className="mt-5 flex items-center justify-between">
                <span className="text-xs font-semibold tracking-wider uppercase text-[#18181B]">
                  Quantity
                </span>
                <div className="inline-flex items-center border border-black/15">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-10 w-10 items-center justify-center text-[#18181B] hover:bg-[#F0EFEA] cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-10 text-center text-sm font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Increase quantity"
                    className="flex h-10 w-10 items-center justify-center text-[#18181B] hover:bg-[#F0EFEA] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Primary Actions */}
            <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, selectedSize, quantity);
                  onClose();
                }}
                className="inline-flex h-12 items-center justify-center gap-2 border border-[#18181B] bg-white px-4 text-sm font-semibold text-[#18181B] transition-colors hover:bg-[#F0EFEA] whitespace-nowrap cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Add to Bag</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onBuyNow(product, selectedSize, quantity);
                  onClose();
                }}
                className="inline-flex h-12 items-center justify-center bg-[#B91C1C] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#991B1B] whitespace-nowrap cursor-pointer"
              >
                Order Now (COD)
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
