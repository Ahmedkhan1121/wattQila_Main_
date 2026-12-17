export interface Product {
  id: string;
  slug: string;
  name: string;
  series: string;
  tagline: string;
  badge: string;
  price: number;
  formattedPrice: string;
  capacityWh: number;
  acContinuousW: number;
  surgeW: number;
  batteryChemistry: string;
  cycleLife: string;
  upsLatency: string;
  weightKg: number;
  dimensions: string;
  portsCount: number;
  portsBreakdown: {
    ac: string;
    usbC: string;
    usbA: string;
    dcCar: string;
    special?: string;
  };
  rechargeTimes: {
    wallAc: string;
    solarMppt: string;
    car12V: string;
  };
  image: string;
  heroImage?: string;
  images?: string[];
  /** Optional captions aligned by index with `images`; blank captions are valid. */
  imageCaptions?: string[];
  /** Cloudinary asset IDs aligned by index with `images` for safe cleanup. */
  imagePublicIds?: string[];
  features: string[];
  recommendedUse: string[];
  appliancesRuntime: {
    name: string;
    watts: number;
    hours: string;
  }[];
  expandable: boolean;
  maxExpandableWh?: number;
}

/** Product lifecycle managed from the admin catalogue. */
export type ProductStatus = "Pending" | "Published" | "Archived";

/**
 * The persisted admin product object. It extends the storefront view model with
 * the business fields used by the catalogue master and the WhatsApp handoff.
 */
export interface ProductRecord extends Product {
  images: string[];
  imageCaptions?: string[];
  imagePublicIds?: string[];
  warranty: string;
  companyName: string;
  productType: string;
  productName: string;
  continuousOutput: number;
  surgeCapacity: number;
  totalOutlets: number;
  unitWeight: number;
  description: string;
  status: ProductStatus;
  updatedAt: string;
}

export interface ApplianceVariant {
  label: string;
  watts: number;
}

export interface Appliance {
  id: string;
  name: string;
  watts: number;
  icon: string;
  category: "essential" | "comfort" | "heavy";
  description?: string;
  variants?: ApplianceVariant[];
  tags?: string[];
  defaultCount?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  /** Number of extra battery packs selected for an expandable station. */
  expansionTier?: number;
}

export interface OrderShipping {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  address: string;
  province: string;
  postalCode?: string;
  deliveryNotes?: string;
}

export type InquiryStatus = "New" | "In Progress" | "Resolved";

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  city?: string;
  inquiryType?: string;
  message: string;
  createdAt: string;
  status: InquiryStatus;
  adminNotes?: string;
  updatedAt?: string;
}

export interface OrderStatusHistory {
  status: OrderStatus;
  timestamp: string;
  note?: string;
}

export type WorkflowOrderStatus =
  | "Pending"
  | "Pending Confirmation"
  | "Confirmed"
  | "Cancelled"
  | "Completed";

/** Legacy values remain readable until existing rows are naturally updated. */
export type LegacyOrderStatus =
  | "Pending Verification"
  | "Processing"
  | "Dispatched"
  | "Delivered"
  | "Done";

export type OrderStatus = WorkflowOrderStatus | LegacyOrderStatus;

/** Snapshot of product details stored with an order for the WhatsApp handoff. */
export interface OrderItemSnapshot {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  expansionTier?: number;
  description?: string;
  companyName?: string;
  productType?: string;
  warranty?: string;
  capacityWh?: number;
  continuousOutput?: number;
  surgeCapacity?: number;
  totalOutlets?: number;
  unitWeight?: number;
  images?: string[];
}

export interface Order {
  id: string;
  createdAt: string;
  status: OrderStatus;
  items: OrderItemSnapshot[];
  subtotal: number;
  shippingFee: number;
  discount?: number;
  total: number;
  shipping: OrderShipping;
  paymentMethod: "whatsapp" | "bank_transfer" | "cod" | "card";
  paymentReference?: string;
  slipUrl?: string; // Base64 data URL or uploaded image receipt
  trackingNumber?: string;
  courierName?: string;
  adminNotes?: string;
  estimatedDelivery?: string;
  history?: OrderStatusHistory[];
  userId?: string;
  /** Required WhatsApp number used for the order confirmation chat. */
  whatsapp: string;
  /** Identifies a checkout draft so retries reuse one Pending order. */
  checkoutKey?: string;
  /** True until the customer submits the checkout contact details. */
  checkoutDraft?: boolean;
  confirmedAt?: string;
  completedAt?: string;
  cancelledAt?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "admin" | "customer";
  createdAt: string;
  defaultShipping?: Partial<OrderShipping>;
}

export interface AdminAnalytics {
  activeOrderValue: number;
  completedRevenue: number;
  totalOrders: number;
  pendingCount: number;
  pendingConfirmationCount: number;
  confirmedCount: number;
  cancelledCount: number;
  completedCount: number;
  totalCapacityWhSold: number;
  recentOrders: Order[];
}
