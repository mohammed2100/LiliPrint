/*
  # Create products table for printing business e-commerce

  1. New Tables
    - `products`
      - `id` (uuid, primary key)
      - `name_key` (text) - Translation key for product name
      - `category` (text) - Product category (tshirt, mug)
      - `price` (numeric) - Product price
      - `image_url` (text) - Product image URL
      - `description_key` (text) - Translation key for description
      - `created_at` (timestamptz) - Creation timestamp
  
  2. Security
    - Enable RLS on `products` table
    - Add policy for public read access (anyone can view products)
*/

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name_key text NOT NULL,
  category text NOT NULL CHECK (category IN ('tshirt', 'mug')),
  price numeric NOT NULL CHECK (price >= 0),
  image_url text NOT NULL,
  description_key text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view products"
  ON products
  FOR SELECT
  USING (true);