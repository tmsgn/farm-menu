export interface Category {
  id: string;
  name: string;
  created_at: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  image_url: string | null;
  is_active: boolean;
  price: number;
  category_id: string | null;
  created_at: string;
  updated_at: string;
  categories?: Category | null; // Joined category
}
