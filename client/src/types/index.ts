export interface Product {
  id: string;
  name: string;
  image: string;
  images: string[]; // gallery images
  price: number;
  slug: string,
  originalPrice?: number;
  colors: string[];
  description?: string;
  highlights?: string[];
  fabric?: string;
  fit?: string;
  care?: string[];
  sizes: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  size?: string;
  color?: string;
}

export interface SizeChartRow {
  size: string;
  chest: string;
  length: string;
  shoulder: string;
  sleeve: string;
}

export interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
  number: string;
}
