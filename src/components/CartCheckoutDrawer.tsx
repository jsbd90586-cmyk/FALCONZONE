import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import {
  DHAKA_DELIVERY_FEE,
  FREE_DELIVERY_THRESHOLD,
  OUTSIDE_DHAKA_DELIVERY_FEE,
} from '../data/products';
import {
  CartItem,
  CustomerProfile,
  DeliveryZone,
  OrderRecord,
  SizeOption,
} from '../types';
import { ProductVisual } from './ProductVisual';

interface CartCheckoutDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  profile: CustomerProfile;
  onUpdateQty: (productId: string, size: SizeOption, delta: number) => void;
  onRemoveItem: (productId: string, size: SizeOption) => void;
  onOrderConfirmed: (order: OrderRecord) => void;
  onTrackNewOrder: (orderId: string) => void;
}

type DrawerStep = 'bag' | 'checkout' | 'confirmed';

export const CartCheckoutDrawer: React.FC<CartCheckoutDrawerProps> = ({
  isOpen,
  onClose,
  items,
  profile,
  onUpdateQty,
  onRemoveItem,
  onOrderConfirmed,
  onTrackNewOrder,
}) => {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [zone, setZone] = useState<DeliveryZone>(profile.zone);
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState('');

  // Customer COD Checkout Form State
  const [customerName, setCustomerName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [address, setAddress] = useState(profile.address);
  const [note, setNote] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (isOpen && step === 'bag') {
      setZone(profile.zone);
      setCustomerName(profile.name);
      setPhone(profile.phone);
      setAddress(profile.address);
    }
  }, [isOpen, step, profile]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const discount = appliedPromo === 'FALCON10' ? Math.round(subtotal * 0.1) : 0;
  const discountedSubtotal = Math.max(0, subtotal - discount);
  const qualifiesFreeShipping = discountedSubtotal >= FREE_DELIVERY_THRESHOLD;
  const baseDeliveryFee =
    zone === 'dhaka' ? DHAKA_DELIVERY_FEE : OUTSIDE_DHAKA_DELIVERY_FEE;
  const deliveryCharge =
    items.length === 0 ? 0 : qualifiesFreeShipping ? 0 : baseDeliveryFee;
  const total = discountedSubtotal + deliveryCharge;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (code === 'FALCON10') {
      setAppliedPromo('FALCON10');
      setPromoError('');
    } else {
      setPromoError('Invalid code. Try FALCON10 for 10% off.');
    }
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/[\s-]/g, '');
    if (customerName.trim().length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!/^01[3-9]\d{8}$/.test(cleanedPhone)) {
      setFormError('Enter a valid 11-digit Bangladeshi mobile number (e.g. 017XXXXXXXX).');
      return;
    }
    if (address.trim().length < 8) {
      setFormError('Please provide your full house, road, and area address.');
      return;
    }

    const randomNum = Math.floor(1100 + Math.random() * 8800);
    const newOrder: OrderRecord = {
      orderId: `FZ-${randomNum}`,
      createdAt: new Date().toISOString(),
      customerName: customerName.trim(),
      phone: cleanedPhone,
      zone,
      address: address.trim(),
      note: note.trim() || undefined,
      items: items.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        size: item.size,
        quantity: item.quantity,
        unitPrice: item.product.price,
      })),
      subtotal,
      discount,
      deliveryCharge,
      total,
      statusStep: 1,
    };

    setFormError('');
    setConfirmedOrder(newOrder);
    setStep('confirmed');
    onOrderConfirmed(newOrder);
  };

  const handleResetAndClose = () => {
    setStep('bag');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      onClick={handleResetAndClose}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag and Cash on Delivery Checkout"
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex h-16 items-center justify-between border-b border-black/10 px-6">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Back to bag"
                className="flex h-8 w-8 items-center justify-center text-[#52525B] hover:text-[#18181B] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <h2 className="font-display text-lg font-bold text-[#18181B]">
              {step === 'bag' && 'Your Shopping Bag'}
              {step === 'checkout' && 'Cash on Delivery Checkout'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close drawer"
            className="flex h-9 w-9 items-center justify-center text-[#52525B] hover:bg-[#F0EFEA] hover:text-[#18181B] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="space-y-6 py-2">
              <div className="border border-[#15803D]/25 bg-[#F0FDF4] p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#15803D]" />
                  <div>
                    <p className="font-display text-base font-bold text-[#18181B]">
                      Order {confirmedOrder.orderId} Confirmed
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#3F3F46]">
                      Preparing shipment for{' '}
                      <span className="font-semibold">
                        {confirmedOrder.customerName}
                      </span>{' '}
                      ({confirmedOrder.phone}). Pay via Cash on Delivery upon
                      parcel arrival.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3 border border-black/10 p-4 text-sm">
                <div className="flex items-center justify-between border-b border-black/8 pb-2.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#71717A]">
                    Receipt Summary
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#18181B]">
                    {confirmedOrder.orderId}
                  </span>
                </div>

                <ul className="space-y-2 text-xs text-[#3F3F46]">
                  {confirmedOrder.items.map((item) => (
                    <li
                      key={`${item.productId}-${item.size}`}
                      className="flex justify-between gap-2"
                    >
                      <span>
                        {item.name} ({item.size}) × {item.quantity}
                      </span>
                      <span className="font-semibold tabular-nums">
                        ৳{(item.unitPrice * item.quantity).toLocaleString()}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="space-y-1.5 border-t border-black/8 pt-2.5 text-xs tabular-nums">
                  <div className="flex justify-between text-[#52525B]">
                    <span>Delivery ({confirmedOrder.zone === 'dhaka' ? 'Inside Dhaka' : 'Outside Dhaka'})</span>
                    <span>
                      {confirmedOrder.deliveryCharge === 0
                        ? 'Free'
                        : `৳${confirmedOrder.deliveryCharge}`}
                    </span>
                  </div>
                  {confirmedOrder.discount > 0 && (
                    <div className="flex justify-between text-[#15803D]">
                      <span>Promo Discount</span>
                      <span>-৳{confirmedOrder.discount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between pt-1 text-sm font-bold text-[#18181B]">
                    <span>Payable on Delivery</span>
                    <span>৳{confirmedOrder.total.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    const id = confirmedOrder.orderId;
                    setStep('bag');
                    onClose();
                    onTrackNewOrder(id);
                  }}
                  className="flex h-11 w-full items-center justify-center bg-[#18181B] text-sm font-semibold text-white hover:bg-[#27272A] cursor-pointer"
                >
                  Track Order {confirmedOrder.orderId}
                </button>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="flex h-11 w-full items-center justify-center border border-black/15 text-sm font-medium text-[#18181B] hover:bg-[#F0EFEA] cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center bg-[#F0EFEA] text-[#71717A]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <p className="font-display mt-4 text-base font-semibold text-[#18181B]">
                Your bag is empty
              </p>
              <p className="mt-1 max-w-xs text-sm text-[#71717A]">
                Explore our slub cotton katuas, zero-neck kurtas, and festive
                panjabis to start your order.
              </p>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="mt-6 h-10 bg-[#18181B] px-5 text-sm font-medium text-white hover:bg-[#27272A] cursor-pointer"
              >
                Browse Collection
              </button>
            </div>
          ) : step === 'bag' ? (
            <div className="space-y-5">
              {/* Free shipping threshold progress */}
              <div className="border border-black/10 bg-[#F7F6F3] p-3.5 text-xs">
                <div className="flex items-center gap-2 font-medium text-[#18181B]">
                  <Truck className="h-4 w-4 text-[#B91C1C]" />
                  {qualifiesFreeShipping ? (
                    <span>Unlocked Free Nationwide Delivery</span>
                  ) : (
                    <span className="tabular-nums">
                      Add ৳
                      {(
                        FREE_DELIVERY_THRESHOLD - discountedSubtotal
                      ).toLocaleString()}{' '}
                      more for Free Delivery
                    </span>
                  )}
                </div>
              </div>

              {/* Cart Items */}
              <ul className="divide-y divide-black/10">
                {items.map((item) => (
                  <li
                    key={`${item.product.id}-${item.size}`}
                    className="flex gap-4 py-4"
                  >
                    <div className="h-20 w-20 shrink-0 overflow-hidden bg-[#F0EFEA]">
                      <ProductVisual
                        image={item.product.image}
                        visualStyle={item.product.visualStyle}
                        name={item.product.name}
                        colorHex={item.product.colorHex}
                        id={item.product.id}
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold text-[#18181B]">
                            {item.product.name}
                          </p>
                          <p className="mt-0.5 text-xs text-[#71717A]">
                            Size: {item.size} · {item.product.colorName}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            onRemoveItem(item.product.id, item.size)
                          }
                          aria-label={`Remove ${item.product.name}`}
                          className="p-1 text-[#A1A1AA] hover:text-[#B91C1C] cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center border border-black/15">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQty(item.product.id, item.size, -1)
                            }
                            aria-label="Decrease quantity"
                            className="flex h-7 w-7 items-center justify-center text-[#18181B] hover:bg-[#F0EFEA] cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQty(item.product.id, item.size, 1)
                            }
                            aria-label="Increase quantity"
                            className="flex h-7 w-7 items-center justify-center text-[#18181B] hover:bg-[#F0EFEA] cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <span className="text-sm font-bold text-[#18181B] tabular-nums">
                          ৳{(item.product.price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Delivery Zone Selector */}
              <div className="space-y-2 border-t border-black/10 pt-4">
                <span className="block text-xs font-semibold tracking-wider uppercase text-[#18181B]">
                  Delivery Area
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setZone('dhaka')}
                    className={`border px-3 py-2.5 text-left text-xs transition-colors cursor-pointer ${
                      zone === 'dhaka'
                        ? 'border-[#18181B] bg-[#18181B] text-white'
                        : 'border-black/15 bg-white text-[#18181B] hover:border-black/35'
                    }`}
                  >
                    <p className="font-semibold">Inside Dhaka</p>
                    <p className="mt-0.5 opacity-80 tabular-nums">
                      ৳{DHAKA_DELIVERY_FEE} · 24–48 hrs
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setZone('outside')}
                    className={`border px-3 py-2.5 text-left text-xs transition-colors cursor-pointer ${
                      zone === 'outside'
                        ? 'border-[#18181B] bg-[#18181B] text-white'
                        : 'border-black/15 bg-white text-[#18181B] hover:border-black/35'
                    }`}
                  >
                    <p className="font-semibold">Outside Dhaka</p>
                    <p className="mt-0.5 opacity-80 tabular-nums">
                      ৳{OUTSIDE_DHAKA_DELIVERY_FEE} · 2–4 Days
                    </p>
                  </button>
                </div>
              </div>

              {/* Promo Code */}
              <form onSubmit={handleApplyPromo} className="space-y-1.5">
                <label
                  htmlFor="promo-code"
                  className="block text-xs font-medium text-[#52525B]"
                >
                  Promo Code (use <span className="font-mono font-semibold text-[#18181B]">FALCON10</span> for 10% off)
                </label>
                <div className="flex gap-2">
                  <input
                    id="promo-code"
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Enter FALCON10"
                    className="h-10 flex-1 border border-black/15 px-3 text-sm uppercase placeholder:normal-case focus:border-[#18181B] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-10 border border-[#18181B] px-4 text-xs font-semibold text-[#18181B] hover:bg-[#18181B] hover:text-white cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoError && (
                  <p className="text-xs text-[#B91C1C]">{promoError}</p>
                )}
                {appliedPromo && (
                  <p className="text-xs font-medium text-[#15803D]">
                    {appliedPromo} applied — 10% savings active.
                  </p>
                )}
              </form>
            </div>
          ) : (
            /* Checkout COD Verification Form */
            <form
              id="cod-checkout-form"
              onSubmit={handleSubmitOrder}
              className="space-y-4"
            >
              <div className="border border-black/10 bg-[#F7F6F3] p-3.5 text-xs text-[#3F3F46]">
                <p className="font-semibold text-[#18181B]">
                  Cash on Delivery (COD)
                </p>
                <p className="mt-0.5">
                  No advance payment required. Pay ৳{total.toLocaleString()} in
                  cash when you inspect and receive your parcel.
                </p>
              </div>

              <div>
                <label
                  htmlFor="cod-name"
                  className="block text-xs font-semibold text-[#18181B]"
                >
                  Full Name *
                </label>
                <input
                  id="cod-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Rafiqul Islam"
                  className="mt-1.5 h-11 w-full border border-black/15 px-3 text-sm focus:border-[#18181B] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="cod-phone"
                  className="block text-xs font-semibold text-[#18181B]"
                >
                  Mobile Number (BD) *
                </label>
                <input
                  id="cod-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="017XXXXXXXX"
                  className="mt-1.5 h-11 w-full border border-black/15 px-3 font-mono text-sm focus:border-[#18181B] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#18181B]">
                  Delivery Zone *
                </label>
                <div className="mt-1.5 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setZone('dhaka')}
                    className={`h-10 border text-xs font-medium cursor-pointer ${
                      zone === 'dhaka'
                        ? 'border-[#18181B] bg-[#18181B] text-white'
                        : 'border-black/15 text-[#18181B]'
                    }`}
                  >
                    Inside Dhaka (৳{qualifiesFreeShipping ? 0 : DHAKA_DELIVERY_FEE})
                  </button>
                  <button
                    type="button"
                    onClick={() => setZone('outside')}
                    className={`h-10 border text-xs font-medium cursor-pointer ${
                      zone === 'outside'
                        ? 'border-[#18181B] bg-[#18181B] text-white'
                        : 'border-black/15 text-[#18181B]'
                    }`}
                  >
                    Outside Dhaka (৳{qualifiesFreeShipping ? 0 : OUTSIDE_DHAKA_DELIVERY_FEE})
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="cod-address"
                  className="block text-xs font-semibold text-[#18181B]"
                >
                  Full Delivery Address *
                </label>
                <textarea
                  id="cod-address"
                  required
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House, Road, Block/Sector, Thana & District"
                  className="mt-1.5 w-full border border-black/15 p-3 text-sm focus:border-[#18181B] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="cod-note"
                  className="block text-xs font-semibold text-[#18181B]"
                >
                  Delivery Note (Optional)
                </label>
                <input
                  id="cod-note"
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g. Call before arrival after 4 PM"
                  className="mt-1.5 h-10 w-full border border-black/15 px-3 text-sm focus:border-[#18181B] focus:outline-none"
                />
              </div>

              {formError && (
                <p className="border border-[#B91C1C]/30 bg-[#FEF2F2] p-2.5 text-xs font-medium text-[#B91C1C]">
                  {formError}
                </p>
              )}
            </form>
          )}
        </div>

        {/* Sticky Drawer Footer Totals & Action */}
        {step !== 'confirmed' && items.length > 0 && (
          <div className="border-t border-black/10 bg-[#F7F6F3] p-6">
            <div className="space-y-1.5 text-xs tabular-nums">
              <div className="flex justify-between text-[#52525B]">
                <span>Subtotal</span>
                <span>৳{subtotal.toLocaleString()}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#15803D]">
                  <span>Discount (FALCON10)</span>
                  <span>-৳{discount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-[#52525B]">
                <span>
                  Delivery ({zone === 'dhaka' ? 'Inside Dhaka' : 'Outside Dhaka'})
                </span>
                <span>
                  {deliveryCharge === 0 ? 'Free' : `৳${deliveryCharge}`}
                </span>
              </div>
              <div className="flex justify-between border-t border-black/10 pt-2 text-base font-bold text-[#18181B]">
                <span>Total (COD)</span>
                <span>৳{total.toLocaleString()}</span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="mt-4 flex h-12 w-full items-center justify-center bg-[#B91C1C] text-sm font-semibold text-white transition-colors hover:bg-[#991B1B] cursor-pointer"
              >
                Proceed to Cash on Delivery
              </button>
            ) : (
              <button
                type="submit"
                form="cod-checkout-form"
                className="mt-4 flex h-12 w-full items-center justify-center bg-[#B91C1C] text-sm font-semibold text-white transition-colors hover:bg-[#991B1B] cursor-pointer"
              >
                Confirm Order · ৳{total.toLocaleString()}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
