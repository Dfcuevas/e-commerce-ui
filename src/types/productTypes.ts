// Types extracted from products constant

/**
 * Available product colors
 */
export type Color =
  | "gray"
  | "purple"
  | "green"
  | "blue"
  | "black"
  | "white"
  | "pink"
  | "red"
  | "orange";

/**
 * Available product sizes
 * Includes clothing sizes (s, m, l, xl, xxl) and shoe sizes (40, 42, 43, 44)
 */
export type Size = "s" | "m" | "l" | "xl" | "xxl" | "40" | "42" | "43" | "44";

/**
 * Product images mapped by color
 * Each color key maps to an image path
 */
export type ProductImages = {
  [key in Color]?: string;
};

/**
 * Main Product type
 */
export type ProductType = {
  id: number | string;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  sizes: Size[];
  colors: Color[];
  images: ProductImages;
};
