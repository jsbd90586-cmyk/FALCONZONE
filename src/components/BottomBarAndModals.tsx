import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Headphones,
  Heart,
  Home,
  MapPin,
  MessageCircle,
  PackageCheck,
  Phone,
  RefreshCw,
  Search,
  ShieldCheck,
  ShoppingCart,
  Star,
  Trash2,
  Truck,
  User,
  X,
} from 'lucide-react';
import {
  DHAKA_DELIVERY_FEE,
  FREE_DELIVERY_THRESHOLD,
  OUTSIDE_DHAKA_DELIVERY_FEE,
  SIZE_CHART,
} from '../data/products';
import { CustomerProfile, OrderRecord, Product } from '../types';
import { ProductVisual } from './ProductVisual';
import { ProfileDrawer } from './ProfileDrawer';
import { TrustTopic } from './PromoAndTrustSection';

export type ActiveModalType =
  | 'profile'
  | 'wishlist'
  | 'tracking'
  | 'about'
  | 'contact'
  | 'support'
  | 'whatsapp'
  | TrustTopic
  | null;

interface BottomBarAndModalsProps {
  wishlistProducts: Product[];
  cartCount: number;
  orders: OrderRecord[];
  profile: CustomerProfile;
  activeModal: ActiveModalType;
  onOpenModal: (modal: ActiveModalType) => void;
  onSaveProfile: (updated: CustomerProfile) => void;
  onGoHome: () => void;
  onOpenBag: () => void;
  onRemoveWishlist: (id: string) => void;
  onOrderFromWishlist: (product: Product) => void;
  onJumpToShop: () => void;
}

const STEPS = [
  { step: 1, label: 'Confirmed' },
  { step: 2, label: 'Packed' },
  { step: 3, label: 'Dispatched' },
  { step: 4, label: 'Delivered' },
] as const;

const CUSTOMER_REVIEWS = [
  {
    name: 'Mahmudul Hasan',
    city: 'Uttara, Dhaka',
    item: 'Olive Slub Katua',
    quote:
      'Fabric khub comfortable ar goromer jonno perfect. 24 ghontar moddhe parcel peyechi.',
  },
  {
    name: 'Sabbir Hossain',
    city: 'Agrabad, Chattogram',
    item: 'Premium High Neck Jacket || BLACK',
    quote:
      'Chobi-te jemon dekhechilam thik temon-i peyechi. Stitching ar zipper quality onek valo.',
  },
  {
    name: 'Nafis Chowdhury',
    city: 'Zindabazar, Sylhet',
    item: '90s Classic Embroidered Panjabi',
    quote:
      'Size exchange korte hoyechilo, kono jhamela chara 3 diner moddhe swap kore diyeche.',
  },
];

export const BottomBarAndModals: React.FC<BottomBarAndModalsProps> = ({
  wishlistProducts,
  cartCount,
  orders,
  profile,
  activeModal,
  onOpenModal,
  onSaveProfile,
  onGoHome,
  onOpenBag,
  onRemoveWishlist,
  onOrderFromWishlist,
  onJumpToShop,
}) => {
  const [waVisible, setWaVisible] = useState(true);
  const [waMessage, setWaMessage] = useState('');
  const [waSent, setWaSent] = useState(false);

  const [trackInput, setTrackInput] = useState(orders[0]?.orderId || 'FZ-1042');
  const [trackedOrder, setTrackedOrder] = useState<OrderRecord | null>(
    orders[0] ?? null
  );
  const [trackNotFound, setTrackNotFound] = useState(false);
  const [selectedSupportChannel, setSelectedSupportChannel] = useState<string | null>(null);

  useEffect(() => {
    if (orders.length > 0) {
      setTrackInput(orders[0].orderId);
      setTrackedOrder(orders[0]);
      setTrackNotFound(false);
    }
  }, [orders]);

  const handleTrackLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = trackInput.trim().toUpperCase().replace(/^#/, '');
    const found = orders.find((o) => o.orderId.toUpperCase() === normalized);
    if (found) {
      setTrackedOrder(found);
      setTrackNotFound(false);
    } else {
      setTrackedOrder(null);
      setTrackNotFound(true);
    }
  };

  const handleWaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!waMessage.trim()) return;
    setWaSent(true);
    window.setTimeout(() => {
      setWaSent(false);
      setWaMessage('');
      onOpenModal(null);
    }, 1800);
  };

  const isDialogModal =
    activeModal !== null &&
    activeModal !== 'wishlist' &&
    activeModal !== 'profile';

  return (
    <>
      {/* Floating Green WhatsApp Quick Chat Widget */}
      {waVisible && (
        <div className="fixed right-3 bottom-16 z-40 sm:right-5 sm:bottom-20">
          <div className="relative">
            <button
              type="button"
              onClick={() => setWaVisible(false)}
              aria-label="Hide WhatsApp button"
              className="absolute -top-2 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#111111] shadow-md hover:bg-[#F4F4F5] cursor-pointer"
            >
              <X className="h-3 w-3 stroke-[2.5]" />
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('whatsapp')}
              aria-label="Chat on WhatsApp"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 cursor-pointer"
            >
              <MessageCircle className="h-6 w-6 fill-white text-[#25D366]" />
            </button>
          </div>
        </div>
      )}

      {/* Sticky Bottom 5-Tab Bar */}
      <nav
        aria-label="Bottom Navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-white shadow-[0_-4px_14px_rgba(0,0,0,0.06)]"
      >
        <div className="mx-auto grid h-14 max-w-6xl grid-cols-5">
          <button
            type="button"
            onClick={onGoHome}
            className="flex flex-col items-center justify-center gap-0.5 text-[#111111] hover:bg-[#F4F4F5] cursor-pointer"
          >
            <Home className="h-5 w-5 stroke-[2.1]" />
            <span className="text-[11px] font-medium">Home</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenModal('wishlist')}
            className="relative flex flex-col items-center justify-center gap-0.5 text-[#111111] hover:bg-[#F4F4F5] cursor-pointer"
          >
            <div className="relative">
              <Heart className="h-5 w-5 stroke-[2]" />
              <span className="absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#09090B] px-1 text-[10px] font-bold text-white tabular-nums">
                {wishlistProducts.length}
              </span>
            </div>
            <span className="text-[11px] font-medium">Wishlist</span>
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            className="relative flex flex-col items-center justify-center gap-0.5 text-[#111111] hover:bg-[#F4F4F5] cursor-pointer"
          >
            <div className="relative">
              <ShoppingCart className="h-5 w-5 stroke-[2]" />
              <span className="absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#09090B] px-1 text-[10px] font-bold text-white tabular-nums">
                {cartCount}
              </span>
            </div>
            <span className="text-[11px] font-semibold">BAG</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSelectedSupportChannel(null);
              onOpenModal('support');
            }}
            className="flex flex-col items-center justify-center gap-0.5 text-[#111111] hover:bg-[#F4F4F5] cursor-pointer"
          >
            <Headphones className="h-5 w-5 stroke-[2]" />
            <span className="text-[11px] font-medium">Support</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenModal('profile')}
            className="flex flex-col items-center justify-center gap-0.5 text-[#111111] hover:bg-[#F4F4F5] cursor-pointer"
          >
            <User className="h-5 w-5 stroke-[2]" />
            <span className="text-[11px] font-medium">ME</span>
          </button>
        </div>
      </nav>

      <ProfileDrawer
        isOpen={activeModal === 'profile'}
        profile={profile}
        orders={orders}
        wishlistCount={wishlistProducts.length}
        cartCount={cartCount}
        onClose={() => onOpenModal(null)}
        onSaveProfile={onSaveProfile}
        onOpenWishlist={() => onOpenModal('wishlist')}
        onOpenBag={onOpenBag}
        onOpenSupport={() => onOpenModal('contact')}
      />

      {/* Wishlist Slide-Over Drawer */}
      {activeModal === 'wishlist' && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
          onClick={() => onOpenModal(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Wishlist"
        >
          <div
            className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex h-14 items-center justify-between border-b border-black/10 px-5">
              <h2 className="font-display text-base font-bold text-[#111111]">
                Wishlist ({wishlistProducts.length})
              </h2>
              <button
                type="button"
                onClick={() => onOpenModal(null)}
                aria-label="Close wishlist"
                className="flex h-9 w-9 items-center justify-center text-[#52525B] hover:text-[#111111] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {wishlistProducts.length === 0 ? (
                <div className="py-16 text-center">
                  <Heart className="mx-auto h-8 w-8 text-[#D4D4D8]" />
                  <p className="mt-3 text-sm font-semibold text-[#18181B]">
                    Your wishlist is empty
                  </p>
                  <p className="mt-1 text-xs text-[#71717A]">
                    Tap the heart icon on any item to save it here.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-black/10">
                  {wishlistProducts.map((product) => (
                    <li key={product.id} className="flex gap-3 py-4">
                      <div className="h-20 w-20 shrink-0 overflow-hidden bg-[#F4F4F5]">
                        <ProductVisual
                          image={product.image}
                          visualStyle={product.visualStyle}
                          name={product.name}
                          colorHex={product.colorHex}
                          id={product.id}
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs font-semibold text-[#18181B]">
                            {product.name}
                          </p>
                          <button
                            type="button"
                            onClick={() => onRemoveWishlist(product.id)}
                            aria-label="Remove from wishlist"
                            className="text-[#A1A1AA] hover:text-[#B91C1C] cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-[#111111] tabular-nums">
                            ৳{product.price}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              onOpenModal(null);
                              onOrderFromWishlist(product);
                            }}
                            className="bg-[#050505] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#27272A] cursor-pointer"
                          >
                            Order Now
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Center Dialog Modals */}
      {isDialogModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          onClick={() => onOpenModal(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-h-[88vh] w-full max-w-lg overflow-y-auto bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => onOpenModal(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center text-[#52525B] hover:text-[#111111] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {/* 1. CASH ON DELIVERY */}
            {activeModal === 'cod' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2.5">
                  <Truck className="h-5 w-5 text-[#15803D]" />
                  <h2 className="font-display text-xl font-bold text-[#111111]">
                    Cash on Delivery (COD)
                  </h2>
                </div>
                <p className="text-sm leading-relaxed text-[#52525B]">
                  Order any Falconzone item with zero advance payment. Inspect
                  your parcel on arrival and pay cash directly to our courier
                  rider.
                </p>
                <div className="grid grid-cols-2 gap-3 text-xs tabular-nums">
                  <div className="border border-black/10 bg-[#F9FAFB] p-3">
                    <p className="font-semibold text-[#111111]">Inside Dhaka</p>
                    <p className="mt-1 text-[#52525B]">৳{DHAKA_DELIVERY_FEE} · 24–48 Hours</p>
                  </div>
                  <div className="border border-black/10 bg-[#F9FAFB] p-3">
                    <p className="font-semibold text-[#111111]">Outside Dhaka</p>
                    <p className="mt-1 text-[#52525B]">৳{OUTSIDE_DHAKA_DELIVERY_FEE} · 2–4 Days</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onOpenModal(null);
                    onJumpToShop();
                  }}
                  className="h-10 w-full bg-[#050505] text-xs font-semibold text-white hover:bg-[#27272A] cursor-pointer"
                >
                  Shop Now with Cash on Delivery
                </button>
              </div>
            )}

            {/* 2. 10000+ HAPPY CUSTOMERS */}
            {activeModal === 'reviews' && (
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-bold tracking-wider uppercase text-[#71717A]">
                    Verified Customer Feedback
                  </p>
                  <h2 className="font-display mt-1 text-xl font-bold text-[#111111]">
                    10,000+ Happy Customers Across BD
                  </h2>
                </div>
                <div className="space-y-3">
                  {CUSTOMER_REVIEWS.map((rev) => (
                    <div
                      key={rev.name}
                      className="border border-black/10 bg-[#F9FAFB] p-3.5 text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#111111]">
                          {rev.name} · {rev.city}
                        </span>
                        <span className="inline-flex items-center gap-0.5 font-semibold text-[#111111]">
                          5.0 <Star className="h-3 w-3 fill-[#F59E0B] text-[#F59E0B]" />
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] font-medium text-[#71717A]">
                        Purchased: {rev.item}
                      </p>
                      <p className="mt-1.5 leading-relaxed text-[#3F3F46]">
                        &ldquo;{rev.quote}&rdquo;
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 3. MADE IN BANGLADESH */}
            {activeModal === 'bd' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-5 w-5 text-[#006A4E]" />
                  <h2 className="font-display text-xl font-bold text-[#111111]">
                    Proudly Made in Bangladesh
                  </h2>
                </div>
                <p className="text-sm leading-relaxed text-[#52525B]">
                  Every Falconzone katua, panjabi, and jacket is patterned and
                  stitched locally in Dhaka using export-grade pre-shrunk slub
                  cotton, rayon-rimi blends, and combed cotton twill.
                </p>
                <ul className="space-y-2 border-t border-black/10 pt-3 text-xs text-[#3F3F46]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#006A4E]" />
                    <span>Colorfast vat-dyed fabrics tested for local climate</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#006A4E]" />
                    <span>3-stage quality inspection before courier dispatch</span>
                  </li>
                </ul>
              </div>
            )}

            {/* 4. EASY RETURN & EXCHANGE */}
            {activeModal === 'returns' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2.5">
                  <RefreshCw className="h-5 w-5 text-[#111111]" />
                  <h2 className="font-display text-xl font-bold text-[#111111]">
                    7-Day Easy Return &amp; Exchange
                  </h2>
                </div>
                <p className="text-sm leading-relaxed text-[#52525B]">
                  Wrong chest fit or want a different color? Request a quick
                  size exchange within 7 days of delivery (tags intact and
                  unworn).
                </p>
                <div className="border border-black/10 bg-[#F9FAFB] p-3">
                  <p className="mb-2 text-xs font-bold uppercase text-[#111111]">
                    Standard Size Chart (Inches)
                  </p>
                  <table className="w-full text-left text-xs tabular-nums">
                    <thead>
                      <tr className="border-b border-black/10 text-[#71717A]">
                        <th className="pb-1">Size</th>
                        <th className="pb-1">Chest</th>
                        <th className="pb-1">Length</th>
                        <th className="pb-1">Shoulder</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/5">
                      {SIZE_CHART.map((row) => (
                        <tr key={row.size}>
                          <td className="py-1 font-semibold">{row.size}</td>
                          <td className="py-1">{row.chest}</td>
                          <td className="py-1">{row.length}</td>
                          <td className="py-1">{row.shoulder}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 5. FREE SHIPPING */}
            {activeModal === 'shipping' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2.5">
                  <Truck className="h-5 w-5 text-[#B91C1C]" />
                  <h2 className="font-display text-xl font-bold text-[#111111]">
                    Free Nationwide Shipping
                  </h2>
                </div>
                <p className="text-sm leading-relaxed text-[#52525B] tabular-nums">
                  Orders totaling{' '}
                  <span className="font-bold text-[#111111]">
                    ৳{FREE_DELIVERY_THRESHOLD.toLocaleString()} or more
                  </span>{' '}
                  automatically unlock{' '}
                  <span className="font-semibold text-[#15803D]">
                    ৳0 Free Delivery
                  </span>{' '}
                  anywhere in Bangladesh (Dhaka &amp; all 64 districts).
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onOpenModal(null);
                      onJumpToShop();
                    }}
                    className="h-10 flex-1 bg-[#050505] text-xs font-semibold text-white hover:bg-[#27272A] cursor-pointer"
                  >
                    Browse Products
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onOpenModal(null);
                      onOpenBag();
                    }}
                    className="h-10 flex-1 border border-black/20 text-xs font-semibold text-[#111111] hover:bg-[#F4F4F5] cursor-pointer"
                  >
                    Check My Bag
                  </button>
                </div>
              </div>
            )}

            {/* ORDER TRACKING / ME */}
            {activeModal === 'tracking' && (
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-bold tracking-wider uppercase text-[#71717A]">
                    Customer Account &amp; Order Tracking
                  </p>
                  <h2 className="font-display mt-1 text-xl font-bold text-[#111111]">
                    Track Your Order
                  </h2>
                </div>

                <form onSubmit={handleTrackLookup} className="flex gap-2">
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#71717A]" />
                    <input
                      type="text"
                      value={trackInput}
                      onChange={(e) => setTrackInput(e.target.value)}
                      placeholder="Order ID (e.g. FZ-1042)"
                      className="h-10 w-full border border-black/20 pr-3 pl-9 font-mono text-sm uppercase focus:border-[#111111] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="h-10 bg-[#050505] px-4 text-xs font-semibold text-white cursor-pointer"
                  >
                    Track
                  </button>
                </form>

                {trackNotFound && (
                  <p className="text-xs font-medium text-[#B91C1C]">
                    Order not found. Try FZ-1042 or any order placed in this session.
                  </p>
                )}

                {trackedOrder && (
                  <div className="border border-black/10 bg-[#F9FAFB] p-4">
                    <div className="flex items-center justify-between border-b border-black/10 pb-2.5">
                      <div className="flex items-center gap-2">
                        <PackageCheck className="h-4 w-4 text-[#15803D]" />
                        <span className="font-mono text-sm font-bold text-[#111111]">
                          #{trackedOrder.orderId}
                        </span>
                      </div>
                      <span className="text-xs font-bold text-[#15803D] tabular-nums">
                        COD: ৳{trackedOrder.total}
                      </span>
                    </div>

                    <div className="mt-3 grid grid-cols-4 gap-1.5 text-center text-[11px]">
                      {STEPS.map((s) => {
                        const done = trackedOrder.statusStep >= s.step;
                        return (
                          <div
                            key={s.step}
                            className={`border px-1.5 py-2 font-medium ${
                              done
                                ? 'border-[#111111] bg-[#111111] text-white'
                                : 'border-black/10 bg-white text-[#A1A1AA]'
                            }`}
                          >
                            {s.label}
                          </div>
                        );
                      })}
                    </div>

                    <p className="mt-3 text-xs text-[#52525B]">
                      {trackedOrder.customerName} · {trackedOrder.address}
                    </p>
                  </div>
                )}

                {orders.length > 0 && (
                  <div className="border-t border-black/10 pt-3">
                    <p className="text-xs font-semibold text-[#52525B]">
                      Recent Orders:
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-2">
                      {orders.slice(0, 4).map((o) => (
                        <button
                          key={o.orderId}
                          type="button"
                          onClick={() => {
                            setTrackInput(o.orderId);
                            setTrackedOrder(o);
                            setTrackNotFound(false);
                          }}
                          className="border border-black/15 px-2.5 py-1 font-mono text-xs font-medium hover:bg-[#F4F4F5] cursor-pointer"
                        >
                          {o.orderId}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ABOUT */}
            {activeModal === 'about' && (
              <div className="space-y-3">
                <p className="text-xs font-bold tracking-wider uppercase text-[#71717A]">
                  About Falconzone Bangladesh
                </p>
                <h2 className="font-display text-xl font-bold text-[#111111]">
                  Crafted for Everyday Confidence
                </h2>
                <p className="text-sm leading-relaxed text-[#52525B]">
                  Falconzone is a Dhaka-based men&apos;s fashion label trusted by
                  10,000+ customers across all 64 districts of Bangladesh. We
                  specialize in export-grade slub cotton katuas, 90s classic
                  panjabis, winter high-neck jackets, and mechanical watches.
                </p>
                <div className="grid grid-cols-2 gap-3 border-t border-black/10 pt-3 text-xs">
                  <div>
                    <p className="font-semibold text-[#111111]">Made in Bangladesh</p>
                    <p className="text-[#71717A]">Export-standard fabric &amp; stitching</p>
                  </div>
                  <div>
                    <p className="font-semibold text-[#111111]">7-Day Easy Exchange</p>
                    <p className="text-[#71717A]">Fast size swap nationwide</p>
                  </div>
                </div>
              </div>
            )}

            {/* SUPPORT / CONTACT WITH FACEBOOK, MESSENGER, TIKTOK & WHATSAPP LOGOS */}
            {(activeModal === 'support' || activeModal === 'contact') && (
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-bold tracking-wider uppercase text-[#71717A]">
                    24/7 Customer Care
                  </p>
                  <h2 className="font-display mt-1 text-xl font-bold text-[#111111]">
                    Falconzone Support Channels
                  </h2>
                  <p className="mt-1 text-xs text-[#52525B]">
                    Tap any platform below to message our Dhaka support desk directly.
                  </p>
                </div>

                {/* 4 Official Social & Messaging Logos Grid */}
                <div className="grid grid-cols-2 gap-3">
                  {/* Facebook */}
                  <button
                    type="button"
                    onClick={() => setSelectedSupportChannel('Facebook (@Falconzoneinfo)')}
                    className={`flex items-center gap-3 border p-3.5 text-left transition-all hover:bg-[#F9FAFB] cursor-pointer ${
                      selectedSupportChannel?.startsWith('Facebook')
                        ? 'border-[#1877F2] bg-[#EFF6FF]'
                        : 'border-black/12 bg-white'
                    }`}
                  >
                    <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden="true">
                      <circle cx="20" cy="20" r="20" fill="#1877F2" />
                      <path
                        d="M22.2 31.5V21.2h3.4l.5-4h-3.9v-2.6c0-1.1.3-1.9 1.9-1.9h2.1V9.1c-.4-.1-1.6-.2-3-.2-3 0-5 1.8-5 5.2v3.1h-3.4v4h3.4v10.3h4z"
                        fill="#FFFFFF"
                      />
                    </svg>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#111111]">Facebook</p>
                      <p className="truncate text-[11px] text-[#71717A]">/Falconzoneinfo</p>
                    </div>
                  </button>

                  {/* Messenger */}
                  <button
                    type="button"
                    onClick={() => setSelectedSupportChannel('Messenger (m.me/Falconzoneinfo)')}
                    className={`flex items-center gap-3 border p-3.5 text-left transition-all hover:bg-[#F9FAFB] cursor-pointer ${
                      selectedSupportChannel?.startsWith('Messenger')
                        ? 'border-[#A855F7] bg-[#FAF5FF]'
                        : 'border-black/12 bg-white'
                    }`}
                  >
                    <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden="true">
                      <defs>
                        <linearGradient id="msg-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#0099FF" />
                          <stop offset="55%" stopColor="#A033FF" />
                          <stop offset="100%" stopColor="#FF5280" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M20 3C10.4 3 3 10 3 19c0 5 2.4 9.5 6.3 12.4V37l5.4-3c1.7.5 3.5.7 5.3.7 9.6 0 17-7 17-15.7S29.6 3 20 3z"
                        fill="url(#msg-grad)"
                      />
                      <path
                        d="M11.5 23.2l5-7.9 4 3.4 5-3.4-5 7.9-4-3.4-5 3.4z"
                        fill="#FFFFFF"
                      />
                    </svg>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#111111]">Messenger</p>
                      <p className="truncate text-[11px] text-[#71717A]">Instant Inbox</p>
                    </div>
                  </button>

                  {/* TikTok */}
                  <button
                    type="button"
                    onClick={() => setSelectedSupportChannel('TikTok (@falconzonebd)')}
                    className={`flex items-center gap-3 border p-3.5 text-left transition-all hover:bg-[#F9FAFB] cursor-pointer ${
                      selectedSupportChannel?.startsWith('TikTok')
                        ? 'border-[#111111] bg-[#F4F4F5]'
                        : 'border-black/12 bg-white'
                    }`}
                  >
                    <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden="true">
                      <rect width="40" height="40" rx="20" fill="#09090B" />
                      <path
                        d="M25.6 15.2a6.4 6.4 0 0 0 3.7 1.2v-3.2a3.9 3.9 0 0 1-3.7-3.7h-3.1v14.8a2.7 2.7 0 1 1-2.7-2.7c.3 0 .6 0 .9.1v-3.3a6 6 0 1 0 5.1 5.9v-9z"
                        fill="#25F4EE"
                        transform="translate(-0.8,-0.6)"
                      />
                      <path
                        d="M25.6 15.2a6.4 6.4 0 0 0 3.7 1.2v-3.2a3.9 3.9 0 0 1-3.7-3.7h-3.1v14.8a2.7 2.7 0 1 1-2.7-2.7c.3 0 .6 0 .9.1v-3.3a6 6 0 1 0 5.1 5.9v-9z"
                        fill="#FE2C55"
                        transform="translate(0.8,0.6)"
                      />
                      <path
                        d="M25.6 15.2a6.4 6.4 0 0 0 3.7 1.2v-3.2a3.9 3.9 0 0 1-3.7-3.7h-3.1v14.8a2.7 2.7 0 1 1-2.7-2.7c.3 0 .6 0 .9.1v-3.3a6 6 0 1 0 5.1 5.9v-9z"
                        fill="#FFFFFF"
                      />
                    </svg>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#111111]">TikTok</p>
                      <p className="truncate text-[11px] text-[#71717A]">@falconzonebd</p>
                    </div>
                  </button>

                  {/* WhatsApp */}
                  <button
                    type="button"
                    onClick={() => onOpenModal('whatsapp')}
                    className="flex items-center gap-3 border border-black/12 bg-white p-3.5 text-left transition-all hover:border-[#25D366] hover:bg-[#F0FDF4] cursor-pointer"
                  >
                    <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden="true">
                      <circle cx="20" cy="20" r="20" fill="#25D366" />
                      <path
                        d="M20 9.5c-5.8 0-10.5 4.7-10.5 10.5 0 1.9.5 3.7 1.4 5.3l-1.5 5.4 5.6-1.5c1.5.8 3.2 1.3 5 1.3 5.8 0 10.5-4.7 10.5-10.5S25.8 9.5 20 9.5zm5.8 14.8c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.5-.1-1.1-.3-1.9-.7-3.3-1.4-5.4-4.7-5.6-4.9-.2-.2-1.3-1.8-1.3-3.4s.8-2.4 1.1-2.7c.3-.3.7-.4.9-.4h.7c.2 0 .5-.1.8.6.3.7 1 2.4 1.1 2.6.1.2.1.4 0 .6-.1.2-.2.4-.4.6-.2.2-.4.4-.5.6-.2.2-.4.4-.2.8.2.4 1 1.6 2.1 2.6 1.5 1.3 2.7 1.7 3.1 1.9.4.2.6.1.8-.1.2-.2.9-1.1 1.2-1.4.2-.3.5-.3.8-.2.3.1 2.1 1 2.5 1.2.4.2.6.3.7.4.1.2.1.9-.1 1.6z"
                        fill="#FFFFFF"
                      />
                    </svg>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#111111]">WhatsApp</p>
                      <p className="truncate text-[11px] text-[#71717A]">+880 1700-000000</p>
                    </div>
                  </button>
                </div>

                {selectedSupportChannel && (
                  <div className="border border-black/15 bg-[#F9FAFB] p-3 text-xs text-[#111111]">
                    <p className="font-semibold">
                      Selected: {selectedSupportChannel}
                    </p>
                    <p className="mt-0.5 text-[#52525B]">
                      Search <span className="font-mono font-semibold text-[#111111]">falconzonebd</span> on this platform or tap WhatsApp above to send an instant message.
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-2 border-t border-black/10 pt-3 text-xs text-[#52525B] sm:grid-cols-2">
                  <div className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[#111111]" />
                    <span className="font-mono">+880 1700-000000</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#111111]" />
                    <span>Mirpur DOHS, Dhaka 1216</span>
                  </div>
                </div>
              </div>
            )}

            {/* WHATSAPP QUICK CHAT */}
            {activeModal === 'whatsapp' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-white">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-display text-base font-bold text-[#111111]">
                      Falconzone Quick Support
                    </h2>
                    <p className="text-xs text-[#71717A]">
                      Ask about chest sizing, delivery time, or bulk orders
                    </p>
                  </div>
                </div>

                {waSent ? (
                  <div className="border border-[#15803D]/25 bg-[#F0FDF4] p-4 text-xs font-medium text-[#15803D]">
                    Message received! Our Dhaka support desk will reply shortly.
                  </div>
                ) : (
                  <form onSubmit={handleWaSubmit} className="space-y-3">
                    <textarea
                      rows={3}
                      required
                      value={waMessage}
                      onChange={(e) => setWaMessage(e.target.value)}
                      placeholder="Assalamu Alaikum, I want to know about..."
                      className="w-full border border-black/20 p-3 text-sm focus:border-[#111111] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="flex h-10 w-full items-center justify-center bg-[#25D366] text-sm font-semibold text-white hover:bg-[#1EB956] cursor-pointer"
                    >
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
