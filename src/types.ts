export interface Product {
  id: string;
  name_key: string;
  name: string;
  category: 'tshirt' | 'mug';
  price: number;
  image_url: string;
  description_key: string;
  created_at: string;
}