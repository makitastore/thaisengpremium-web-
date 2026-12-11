export type ProductOption = { name: string; values: string[] };

export type ProductImage = { src: string; alt: string };

export type Product = {
  id: number;
  slug: string;
  /** Item No. (PGS-xxxxxx). Matches the Item No. in Business Central. */
  sku: string;
  name: string;
  categories: string[];
  /** Price per carton in USD. */
  cartonPrice: number;
  unitPriceText: string | null;
  qtyPerCarton: number | null;
  qtyText: string | null;
  origin: string | null;
  material: string | null;
  hsCodes: string[];
  /** Cubic metres per carton. */
  cbm: number | null;
  /** Gross weight per carton (kg). */
  weightKg: number | null;
  /** Carton size L × W × H (cm). */
  dimensionsCm: [number, number, number] | null;
  options: ProductOption[];
  descriptionHtml: string;
  images: ProductImage[];
};

export type Category = {
  slug: string;
  name: string;
  count: number;
  image: string | null;
};

export type CartLine = {
  key: string;
  productId: number;
  slug: string;
  sku: string;
  name: string;
  image: string | null;
  cartonPrice: number;
  cbm: number | null;
  weightKg: number | null;
  options: Record<string, string>;
  qty: number;
};

export type Address = {
  firstName: string;
  lastName: string;
  company: string;
  country: string;
  address1: string;
  address2?: string;
  city: string;
  state?: string;
  postcode: string;
  phone?: string;
  email?: string;
};

export type OrderStatus =
  | "quotation"
  | "po-confirmed"
  | "pi-issued"
  | "ready-to-ship"
  | "shipped"
  | "awaiting-payment"
  | "paid";

export type Totals = {
  subtotal: number;
  handlingFee: number;
  total: number;
  weightKg: number;
  cbm: number;
  cartons: number;
};

export type Order = {
  id: string;
  number: string;
  createdAt: string;
  status: OrderStatus;
  lines: CartLine[];
  totals: Totals;
  billing: Address;
  shipping: Address | null;
  recipients: string[];
  recipientsOther?: string;
  situations: string[];
  situationsOther?: string;
  notes?: string;
  poFileName?: string;
  paymentSlipFileName?: string;
};
