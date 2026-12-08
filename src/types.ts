export type Category =
  | 'All'
  | 'Panjabi'
  | 'Trendy Trouser'
  | 'POLO & T-SHIRT'
  | 'Katua'
  | 'Winter Jacket'
  | 'Watches';

export type SizeOption = 'M' | 'L' | 'XL' | 'XXL';

export type DeliveryZone = 'dhaka' | 'outside';

export interface SizeMeasurement {
  size: SizeOption;
  chest: string;
  length: string;
  shoulder: string;
}

export type VisualStyle =
  | 'photo'
  | 'turtleneck'
  | 'sleeveless-jacket'
  | 'offwhite-jacket'
  | 'stripe-plum'
  | 'stripe-pest'
  | 'trouser'
  | 'polo'
  | 'watch';

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Exclude<Category, 'All'>;
  fabric: string;
  colorName: string;
  colorHex: string;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  rating?: number;
  ratingCount?: number;
  image?: string;
  visualStyle: VisualStyle;
  inStock: boolean;
  sizes: SizeOption[];
  description: string;
  highlights: string[];
  sku: string;
}

export interface CartItem {
  product: Product;
  size: SizeOption;
  quantity: number;
}

export interface OrderRecord {
  orderId: string;
  createdAt: string;
  customerName: string;
  phone: string;
  zone: DeliveryZone;
  address: string;
  note?: string;
  items: {
    productId: string;
    name: string;
    size: SizeOption;
    quantity: number;
    unitPrice: number;
  }[];
  subtotal: number;
  discount: number;
  deliveryCharge: number;
  total: number;
  statusStep: 1 | 2 | 3 | 4;
}

export interface CustomerProfile {
  name: string;
  phone: string;
  zone: DeliveryZone;
  address: string;
  preferredSize: SizeOption;
}

