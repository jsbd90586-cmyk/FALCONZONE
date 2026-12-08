import React, { useEffect, useMemo, useState } from 'react';
import {
  ActiveModalType,
  BottomBarAndModals,
} from './components/BottomBarAndModals';
import { CartCheckoutDrawer } from './components/CartCheckoutDrawer';
import { MensFashionGrid } from './components/MensFashionGrid';
import { ProductDetailModal } from './components/ProductDetailModal';
import { PromoAndTrustSection } from './components/PromoAndTrustSection';
import { StoreHeader } from './components/StoreHeader';
import { INITIAL_DEMO_ORDERS, PRODUCTS } from './data/products';
import {
  CartItem,
  Category,
  CustomerProfile,
  OrderRecord,
  Product,
  SizeOption,
} from './types';

const CART_STORAGE_KEY = 'falconzone_cart_v1';
const WISHLIST_STORAGE_KEY = 'falconzone_wishlist_v1';
const ORDERS_STORAGE_KEY = 'falconzone_orders_v1';
const PROFILE_STORAGE_KEY = 'falconzone_profile_v1';

const DEFAULT_PROFILE: CustomerProfile = {
  name: 'Tanvir Ahmed',
  phone: '01712345678',
  zone: 'dhaka',
  address: 'House 18, Road 6, Mirpur DOHS, Dhaka 1216',
  preferredSize: 'L',
};

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [blackFridayActive, setBlackFridayActive] = useState(false);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      return saved
        ? (JSON.parse(saved) as OrderRecord[])
        : INITIAL_DEMO_ORDERS;
    } catch {
      return INITIAL_DEMO_ORDERS;
    }
  });

  const [profile, setProfile] = useState<CustomerProfile>(() => {
    try {
      const saved = localStorage.getItem(PROFILE_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CustomerProfile) : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  });

  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<ActiveModalType>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors
    }
  }, [profile]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.fabric.toLowerCase().includes(q) ||
        product.colorName.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });

    if (blackFridayActive) {
      return [...list].sort(
        (a, b) => (b.discountPercent ?? 0) - (a.discountPercent ?? 0)
      );
    }
    return list;
  }, [selectedCategory, searchQuery, blackFridayActive]);

  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleAddToCart = (
    product: Product,
    size: SizeOption,
    quantity = 1
  ) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.size === size
      );
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [...prev, { product, size, quantity }];
    });
    setToastMessage(`Added ${product.name} (${size}) to Bag`);
  };

  const handleBuyNow = (product: Product, size: SizeOption, quantity = 1) => {
    handleAddToCart(product, size, quantity);
    setIsCartOpen(true);
  };

  const handleCardOrderNow = (product: Product) => {
    const preferred = product.sizes.includes(profile.preferredSize)
      ? profile.preferredSize
      : product.sizes.includes('L')
        ? 'L'
        : product.sizes[0];
    handleBuyNow(product, preferred, 1);
  };

  const handleUpdateQty = (
    productId: string,
    size: SizeOption,
    delta: number
  ) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId && item.size === size) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, size: SizeOption) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.size === size)
      )
    );
  };

  const handleOrderConfirmed = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setProfile((prev) => ({
      ...prev,
      name: order.customerName,
      phone: order.phone,
      zone: order.zone,
      address: order.address,
    }));
    setCart([]);
  };

  const handleSearchSubmit = () => {
    const el = document.querySelector('#mens-fashion');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectCategory = (cat: Category) => {
    setBlackFridayActive(false);
    setSelectedCategory(cat);
  };

  const handleActivateBlackFriday = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setBlackFridayActive(true);
    const el = document.querySelector('#mens-fashion');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleGoHome = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setBlackFridayActive(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToShop = () => {
    const el = document.querySelector('#mens-fashion');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white pb-20 text-[#111111]">
      <StoreHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
        onSelectCategory={handleSelectCategory}
        onOpenModal={(m) => setActiveModal(m)}
      />

      <main>
        <PromoAndTrustSection
          selectedCategory={selectedCategory}
          blackFridayActive={blackFridayActive}
          onSelectCategory={handleSelectCategory}
          onActivateBlackFriday={handleActivateBlackFriday}
          onOpenTrustDetail={(topic) => setActiveModal(topic)}
        />

        <MensFashionGrid
          products={filteredProducts}
          selectedCategory={selectedCategory}
          searchQuery={searchQuery}
          blackFridayActive={blackFridayActive}
          wishlistIds={wishlistIds}
          onResetFilters={() => {
            setSelectedCategory('All');
            setSearchQuery('');
            setBlackFridayActive(false);
          }}
          onToggleWishlist={handleToggleWishlist}
          onSelectProduct={setActiveProduct}
          onOrderNow={handleCardOrderNow}
          onQuickAddToBag={(product) => {
            const sz = product.sizes.includes(profile.preferredSize)
              ? profile.preferredSize
              : product.sizes[0];
            handleAddToCart(product, sz, 1);
          }}
        />
      </main>

      {/* Clean Footer above Bottom Navigation Bar */}
      <footer className="mx-auto max-w-6xl border-t border-black/10 px-4 py-8 text-center text-xs text-[#71717A]">
        <p className="font-serif text-sm font-black tracking-wider text-[#111111]">
          FALCONZONE™
        </p>
        <p className="mt-1.5">
          Mirpur DOHS, Dhaka 1216 · Nationwide Cash on Delivery · Hotline: +880 1700-000000
        </p>
        <p className="mt-1">© {new Date().getFullYear()} Falconzone Bangladesh</p>
      </footer>

      <BottomBarAndModals
        wishlistProducts={wishlistProducts}
        cartCount={cartCount}
        orders={orders}
        profile={profile}
        activeModal={activeModal}
        onOpenModal={setActiveModal}
        onSaveProfile={setProfile}
        onGoHome={handleGoHome}
        onOpenBag={() => setIsCartOpen(true)}
        onRemoveWishlist={handleToggleWishlist}
        onOrderFromWishlist={handleCardOrderNow}
        onJumpToShop={handleJumpToShop}
      />

      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
      />

      <CartCheckoutDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        profile={profile}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onOrderConfirmed={handleOrderConfirmed}
        onTrackNewOrder={() => setActiveModal('profile')}
      />

      {toastMessage && (
        <div className="fixed bottom-16 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 bg-[#111111] px-4 py-2.5 text-xs font-medium text-white shadow-xl sm:bottom-20">
          <span className="whitespace-nowrap">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="font-bold text-[#FCA5A5] underline underline-offset-4 whitespace-nowrap cursor-pointer"
          >
            View BAG
          </button>
        </div>
      )}
    </div>
  );
}
