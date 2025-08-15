
export type View = 'lead' | 'quote';
export type TeamView = 'quotationTool' | 'priceList';

export interface Lead {
  leadId: string;
  companyName: string;
  contactPerson: string;
  phone: string;
  clientStatus: 'new' | 'existing';
  items: QuoteItem[];
  sellerName: string;
  sellerPhone: string;
}

export interface FollowUpQuestion {
  id: string;
  title: string;
  type: 'options' | 'number';
  options?: string[];
  min?: number;
  max?: number;
  unit?: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  category: string;
  followUpQuestions?: FollowUpQuestion[];
}

export interface QuoteItem {
  product: Product;
  quantity: number;
  path?: string;
  selections?: { [key: string]: string | number };
  parentId?: number; // Links to the parent product that required this item
  isCalculated?: boolean; // True if quantity is calculated by a formula
}

export interface ProductCategory {
  name: string;
  subcategories: ProductCategory[];
  products: Product[];
  subcategoriesTitle?: string;
  productsTitle?: string;
}

export interface SpecialClient {
  name: string;
  discount: string;
  notes?: string;
}

// This type represents a row from the simplified price update CSV.
export type CsvProductRow = {
  name: string;
  price: string;
};

export type FlatProduct = {
  product: Product;
  path: string;
};