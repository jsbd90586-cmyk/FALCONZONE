import React, { useEffect, useState } from 'react';
import {
  Check,
  Heart,
  MapPin,
  PackageCheck,
  Phone,
  Ruler,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { SIZE_CHART } from '../data/products';
import { CustomerProfile, OrderRecord, SizeOption } from '../types';

interface ProfileDrawerProps {
  isOpen: boolean;
  initialTab?: 'orders' | 'address' | 'sizing';
  profile: CustomerProfile;
  orders: OrderRecord[];
  wishlistCount: number;
  cartCount: number;
  onClose: () => void;
  onSaveProfile: (updated: CustomerProfile) => void;
  onOpenWishlist: () => void;
  onOpenBag: () => void;
  onOpenSupport: () => void;
}

const STEPS = [
  { step: 1, label: 'Confirmed' },
  { step: 2, label: 'Packed' },
  { step: 3, label: 'Dispatched' },
  { step: 4, label: 'Delivered' },
] as const;

export const ProfileDrawer: React.FC<ProfileDrawerProps> = ({
  isOpen,
  initialTab = 'orders',
  profile,
  orders,
  wishlistCount,
  cartCount,
  onClose,
  onSaveProfile,
  onOpenWishlist,
  onOpenBag,
  onOpenSupport,
}) => {
  const [activeTab, setActiveTab] = useState<'orders' | 'address' | 'sizing'>(
    initialTab
  );
  const [draft, setDraft] = useState<CustomerProfile>(profile);
  const [savedNotice, setSavedNotice] = useState(false);

  const [trackQuery, setTrackQuery] = useState('');
  const [selectedOrderId, setSelectedOrderId] = useState<string>(
    orders[0]?.orderId || 'FZ-1042'
  );
  const [trackError, setTrackError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      setDraft(profile);
      setSavedNotice(false);
      if (orders[0]) {
        setSelectedOrderId(orders[0].orderId);
      }
    }
  }, [isOpen, initialTab, profile, orders]);

  if (!isOpen) return null;

  const initials = profile.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('') || 'FZ';

  const activeOrder =
    orders.find(
      (o) => o.orderId.toUpperCase() === selectedOrderId.toUpperCase()
    ) ?? orders[0];

  const handleSearchOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = trackQuery.trim().toUpperCase().replace(/^#/, '');
    if (!cleaned) return;
    const match = orders.find((o) => o.orderId.toUpperCase() === cleaned);
    if (match) {
      setSelectedOrderId(match.orderId);
      setTrackError('');
    } else {
      setTrackError(`Order #${cleaned} not found. Try ${orders[0]?.orderId || 'FZ-1042'}.`);
    }
  };

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(draft);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2200);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Customer Profile and Orders"
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-[#F7F6F3] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Profile Header Card */}
        <div className="border-b border-black/10 bg-[#111111] px-5 py-5 text-white">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/25 bg-white text-sm font-bold text-[#111111]">
                {initials}
              </div>
              <div>
                <h2 className="font-display text-base font-bold text-white">
                  {profile.name}
                </h2>
                <p className="mt-0.5 font-mono text-xs text-white/75">
                  {profile.phone}
                </p>
                <p className="mt-0.5 text-[11px] text-white/70">
                  {profile.zone === 'dhaka' ? 'Inside Dhaka' : 'Outside Dhaka'} · Default Size {profile.preferredSize}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close profile"
              className="flex h-8 w-8 items-center justify-center text-white/75 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* 3-Column Account Quick Stats */}
          <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/15 pt-4 text-center">
            <button
              type="button"
              onClick={() => setActiveTab('orders')}
              className="bg-white/8 px-2 py-2 transition-colors hover:bg-white/15 cursor-pointer"
            >
              <p className="font-display text-base font-bold tabular-nums">
                {orders.length}
              </p>
              <p className="text-[11px] text-white/75">Orders</p>
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenWishlist();
              }}
              className="bg-white/8 px-2 py-2 transition-colors hover:bg-white/15 cursor-pointer"
            >
              <p className="font-display text-base font-bold tabular-nums">
                {wishlistCount}
              </p>
              <p className="text-[11px] text-white/75">Wishlist</p>
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenBag();
              }}
              className="bg-white/8 px-2 py-2 transition-colors hover:bg-white/15 cursor-pointer"
            >
              <p className="font-display text-base font-bold tabular-nums">
                {cartCount}
              </p>
              <p className="text-[11px] text-white/75">In Bag</p>
            </button>
          </div>
        </div>

        {/* Segmented Profile Tabs */}
        <div className="grid grid-cols-3 border-b border-black/10 bg-white text-xs font-semibold">
          <button
            type="button"
            onClick={() => setActiveTab('orders')}
            className={`py-3 text-center transition-colors cursor-pointer ${
              activeTab === 'orders'
                ? 'border-b-2 border-[#111111] text-[#111111]'
                : 'text-[#71717A] hover:text-[#111111]'
            }`}
          >
            Orders &amp; Track
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('address')}
            className={`py-3 text-center transition-colors cursor-pointer ${
              activeTab === 'address'
                ? 'border-b-2 border-[#111111] text-[#111111]'
                : 'text-[#71717A] hover:text-[#111111]'
            }`}
          >
            Edit Profile
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('sizing')}
            className={`py-3 text-center transition-colors cursor-pointer ${
              activeTab === 'sizing'
                ? 'border-b-2 border-[#111111] text-[#111111]'
                : 'text-[#71717A] hover:text-[#111111]'
            }`}
          >
            Size &amp; Help
          </button>
        </div>

        {/* Tab Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {activeTab === 'orders' && (
            <div className="space-y-4">
              {/* Order Search */}
              <form onSubmit={handleSearchOrder} className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#71717A]" />
                  <input
                    type="text"
                    value={trackQuery}
                    onChange={(e) => setTrackQuery(e.target.value)}
                    placeholder="Track Order ID (e.g. FZ-1042)"
                    className="h-10 w-full border border-black/15 bg-white pr-3 pl-9 font-mono text-xs uppercase focus:border-[#111111] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="h-10 bg-[#111111] px-4 text-xs font-semibold text-white hover:bg-[#27272A] cursor-pointer"
                >
                  Find
                </button>
              </form>

              {trackError && (
                <p className="text-xs font-medium text-[#B91C1C]">
                  {trackError}
                </p>
              )}

              {/* Active Order Progress Card */}
              {activeOrder && (
                <div className="border border-black/10 bg-white p-4">
                  <div className="flex items-center justify-between border-b border-black/8 pb-3">
                    <div className="flex items-center gap-2">
                      <PackageCheck className="h-4 w-4 text-[#15803D]" />
                      <span className="font-mono text-sm font-bold text-[#111111]">
                        #{activeOrder.orderId}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-[#15803D] tabular-nums">
                      COD: ৳{activeOrder.total.toLocaleString()}
                    </span>
                  </div>

                  {/* 4-Step Delivery Timeline */}
                  <div className="mt-3 grid grid-cols-4 gap-1.5 text-center text-[11px]">
                    {STEPS.map((s) => {
                      const done = activeOrder.statusStep >= s.step;
                      return (
                        <div
                          key={s.step}
                          className={`border px-1 py-2 font-medium ${
                            done
                              ? 'border-[#111111] bg-[#111111] text-white'
                              : 'border-black/10 bg-[#F7F6F3] text-[#A1A1AA]'
                          }`}
                        >
                          {s.label}
                        </div>
                      );
                    })}
                  </div>

                  <ul className="mt-3 space-y-1.5 border-t border-black/8 pt-3 text-xs text-[#3F3F46]">
                    {activeOrder.items.map((item) => (
                      <li
                        key={`${item.productId}-${item.size}`}
                        className="flex justify-between gap-2"
                      >
                        <span className="truncate">
                          {item.name} ({item.size}) × {item.quantity}
                        </span>
                        <span className="shrink-0 font-semibold tabular-nums">
                          ৳{(item.unitPrice * item.quantity).toLocaleString()}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-3 border-t border-black/8 pt-2.5 text-[11px] text-[#71717A]">
                    Deliver to: {activeOrder.address}
                  </p>
                </div>
              )}

              {/* All Order History List */}
              {orders.length > 1 && (
                <div>
                  <p className="mb-2 text-xs font-semibold tracking-wider uppercase text-[#71717A]">
                    All Orders ({orders.length})
                  </p>
                  <div className="space-y-2">
                    {orders.map((order) => {
                      const selected =
                        activeOrder?.orderId === order.orderId;
                      return (
                        <button
                          key={order.orderId}
                          type="button"
                          onClick={() => {
                            setSelectedOrderId(order.orderId);
                            setTrackError('');
                          }}
                          className={`flex w-full items-center justify-between border p-3 text-left text-xs transition-colors cursor-pointer ${
                            selected
                              ? 'border-[#111111] bg-white'
                              : 'border-black/10 bg-white/70 hover:bg-white'
                          }`}
                        >
                          <div>
                            <p className="font-mono font-bold text-[#111111]">
                              #{order.orderId}
                            </p>
                            <p className="mt-0.5 text-[#71717A]">
                              {order.items.length} item(s) ·{' '}
                              {order.zone === 'dhaka'
                                ? 'Inside Dhaka'
                                : 'Outside Dhaka'}
                            </p>
                          </div>
                          <span className="font-semibold text-[#111111] tabular-nums">
                            ৳{order.total.toLocaleString()}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'address' && (
            <form onSubmit={handleProfileSave} className="space-y-4">
              <div className="border border-black/10 bg-white p-4 space-y-3.5">
                <div className="flex items-center gap-2 border-b border-black/8 pb-2.5">
                  <User className="h-4 w-4 text-[#111111]" />
                  <h3 className="text-xs font-bold tracking-wider uppercase text-[#111111]">
                    Saved Delivery Details
                  </h3>
                </div>

                <div>
                  <label
                    htmlFor="prof-name"
                    className="block text-xs font-semibold text-[#18181B]"
                  >
                    Full Name
                  </label>
                  <input
                    id="prof-name"
                    type="text"
                    required
                    value={draft.name}
                    onChange={(e) =>
                      setDraft({ ...draft, name: e.target.value })
                    }
                    className="mt-1 h-10 w-full border border-black/15 px-3 text-sm focus:border-[#111111] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="prof-phone"
                    className="block text-xs font-semibold text-[#18181B]"
                  >
                    Mobile Number (BD)
                  </label>
                  <input
                    id="prof-phone"
                    type="tel"
                    required
                    value={draft.phone}
                    onChange={(e) =>
                      setDraft({ ...draft, phone: e.target.value })
                    }
                    className="mt-1 h-10 w-full border border-black/15 px-3 font-mono text-sm focus:border-[#111111] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#18181B]">
                    Default Delivery Zone
                  </span>
                  <div className="mt-1 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setDraft({ ...draft, zone: 'dhaka' })}
                      className={`h-9 border text-xs font-semibold cursor-pointer ${
                        draft.zone === 'dhaka'
                          ? 'border-[#111111] bg-[#111111] text-white'
                          : 'border-black/15 bg-white text-[#18181B]'
                      }`}
                    >
                      Inside Dhaka (৳60)
                    </button>
                    <button
                      type="button"
                      onClick={() => setDraft({ ...draft, zone: 'outside' })}
                      className={`h-9 border text-xs font-semibold cursor-pointer ${
                        draft.zone === 'outside'
                          ? 'border-[#111111] bg-[#111111] text-white'
                          : 'border-black/15 bg-white text-[#18181B]'
                      }`}
                    >
                      Outside Dhaka (৳120)
                    </button>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#18181B]">
                    Preferred Fit Size
                  </span>
                  <div className="mt-1 grid grid-cols-4 gap-1.5">
                    {(['M', 'L', 'XL', 'XXL'] as SizeOption[]).map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() =>
                          setDraft({ ...draft, preferredSize: sz })
                        }
                        className={`h-9 border text-xs font-semibold cursor-pointer ${
                          draft.preferredSize === sz
                            ? 'border-[#111111] bg-[#111111] text-white'
                            : 'border-black/15 bg-white text-[#18181B]'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="prof-address"
                    className="block text-xs font-semibold text-[#18181B]"
                  >
                    Default Delivery Address
                  </label>
                  <textarea
                    id="prof-address"
                    rows={2}
                    required
                    value={draft.address}
                    onChange={(e) =>
                      setDraft({ ...draft, address: e.target.value })
                    }
                    className="mt-1 w-full border border-black/15 p-2.5 text-sm focus:border-[#111111] focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="flex h-11 w-full items-center justify-center gap-2 bg-[#111111] text-xs font-semibold text-white hover:bg-[#27272A] cursor-pointer"
              >
                {savedNotice ? (
                  <>
                    <Check className="h-4 w-4 text-[#4ADE80]" />
                    <span>Profile Saved (Auto-fills COD Checkout)</span>
                  </>
                ) : (
                  <span>Save Delivery Profile</span>
                )}
              </button>
            </form>
          )}

          {activeTab === 'sizing' && (
            <div className="space-y-4">
              <div className="border border-black/10 bg-white p-4">
                <div className="flex items-center gap-2 border-b border-black/8 pb-2.5">
                  <Ruler className="h-4 w-4 text-[#111111]" />
                  <h3 className="text-xs font-bold tracking-wider uppercase text-[#111111]">
                    My Fit &amp; Size Guide (Inches)
                  </h3>
                </div>
                <p className="mt-2 text-xs text-[#52525B]">
                  Your preferred size is{' '}
                  <span className="font-bold text-[#111111]">
                    {profile.preferredSize}
                  </span>
                  . Compare measurements below before placing an order:
                </p>

                <table className="mt-3 w-full text-left text-xs tabular-nums">
                  <thead>
                    <tr className="border-b border-black/10 text-[#71717A]">
                      <th className="pb-1.5">Size</th>
                      <th className="pb-1.5">Chest</th>
                      <th className="pb-1.5">Length</th>
                      <th className="pb-1.5">Shoulder</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/5">
                    {SIZE_CHART.map((row) => {
                      const isMine = row.size === profile.preferredSize;
                      return (
                        <tr
                          key={row.size}
                          className={isMine ? 'bg-[#F4F4F5] font-semibold' : ''}
                        >
                          <td className="py-2 pl-1">
                            {row.size} {isMine ? '(You)' : ''}
                          </td>
                          <td className="py-2">{row.chest}</td>
                          <td className="py-2">{row.length}</td>
                          <td className="py-2">{row.shoulder}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="space-y-2 border border-black/10 bg-white p-4">
                <h3 className="text-xs font-bold tracking-wider uppercase text-[#111111]">
                  Quick Shortcuts
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenWishlist();
                  }}
                  className="flex w-full items-center justify-between border border-black/10 px-3 py-2.5 text-xs font-medium hover:bg-[#F7F6F3] cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Heart className="h-4 w-4 text-[#B91C1C]" />
                    Saved Wishlist Items
                  </span>
                  <span className="font-mono font-bold tabular-nums">
                    {wishlistCount}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenBag();
                  }}
                  className="flex w-full items-center justify-between border border-black/10 px-3 py-2.5 text-xs font-medium hover:bg-[#F7F6F3] cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <ShoppingBag className="h-4 w-4 text-[#111111]" />
                    Shopping Bag
                  </span>
                  <span className="font-mono font-bold tabular-nums">
                    {cartCount}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenSupport();
                  }}
                  className="flex w-full items-center justify-between border border-black/10 px-3 py-2.5 text-xs font-medium hover:bg-[#F7F6F3] cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-[#15803D]" />
                    Dhaka Hotline &amp; Showroom
                  </span>
                  <span className="text-[#71717A]">+880 1700-000000</span>
                </button>
                <div className="flex items-center gap-2 pt-1 text-[11px] text-[#71717A]">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span>Mirpur DOHS, Dhaka 1216 · Cash on Delivery</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
