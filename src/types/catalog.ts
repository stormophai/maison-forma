export type CategorySlug =
  | "sofas-lounge"
  | "dining-tables"
  | "chairs"
  | "beds"
  | "storage-cabinets"
  | "lighting"
  | "home-decor"
  | "office-furniture";

export type ThreeDShape =
  | "sofa"
  | "chair"
  | "table"
  | "lamp"
  | "cabinet"
  | "bed"
  | "vessel"
  | "desk";

export type LayoutSize = "hero" | "wide" | "medium" | "compact";

export interface ColorOption {
  name: string;
  hex: string;
  finish: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  accentColor: string;
  textColor: string;
  image: string;
  order: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  categorySlug: string;
  categoryName: string;
  shortDescription: string;
  designStory: string;
  material: string;
  dimensions: string;
  weight: string;
  year: string;
  editionNote: string;
  featured: boolean;
  layoutSize: LayoutSize;
  accentColor: string;
  images: string[];
  colors: ColorOption[];
  specs: ProductSpec[];
  threeDShape: ThreeDShape;
  createdAt: string;
  updatedAt: string;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  productSlug?: string;
  productName?: string;
  status: "new" | "reviewed" | "archived";
  createdAt: string;
}

export interface SiteContent {
  brandName: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  storyEyebrow: string;
  storyHeadline: string;
  storyLead: string;
  storyBody: string;
  contactEmail: string;
  contactPhone: string;
  showroomHours: string;
  showroomAddress: string;
  instagramUrl: string;
  pinterestUrl: string;
  behanceUrl: string;
}

export interface CatalogData {
  categories: Category[];
  products: Product[];
  inquiries: Inquiry[];
  siteContent: SiteContent;
}
