export interface Money { amount: string; currencyCode: string }
export interface Media { url: string; altText: string | null; width: number; height: number }
export interface SelectedOption { name: string; value: string }

export interface ProductVariant {
  id: string;
  title: string;
  availableForSale: boolean;
  /** Only populated when the Storefront token has the inventory scope. */
  quantityAvailable: number | null;
  selectedOptions: SelectedOption[];
  price: Money;
  compareAtPrice: Money | null;
}

export interface Product {
  id: string;
  handle: string;
  title: string;
  description: string;
  productType: string;
  tags: string[];
  availableForSale: boolean;
  featuredImage: Media | null;
  images: Media[];
  variants: ProductVariant[];
  price: Money;
  path: string;
}

export interface Collection { id: string; handle: string; title: string; description: string; image: Media | null; path: string }

export interface CartLine {
  id: string;
  quantity: number;
  total: Money;
  variantId: string;
  variantTitle: string;
  product: { handle: string; title: string; productType: string; featuredImage: Media | null };
}

export interface Cart {
  id: string;
  checkoutUrl: string | null;
  totalQuantity: number;
  subtotal: Money;
  lines: CartLine[];
}

/** Implemented by the Shopify Storefront client and by the development mock. */
export interface CommerceProvider {
  getCollectionProducts(handle: string, limit?: number): Promise<Product[]>;
  getProducts(limit?: number): Promise<Product[]>;
  getProduct(handle: string): Promise<Product | null>;
  getCollections(): Promise<Collection[]>;
  getCart(id: string): Promise<Cart | null>;
  createCart(variantId: string, quantity: number): Promise<Cart>;
  addLine(cartId: string, variantId: string, quantity: number): Promise<Cart>;
  updateLine(cartId: string, lineId: string, quantity: number): Promise<Cart>;
  removeLine(cartId: string, lineId: string): Promise<Cart>;
}
