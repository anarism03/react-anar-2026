export type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  category: string;
  brand: string;
  images: string[];
  rating: number;
  stock: number;
  discountPercentage: number;
};

export type ProductForm = {
  title: string;
  price: number;
  description: string;
  category: string;
};

export type ProductErrors = {
  title: string;
  price: string;
  description: string;
  category: string;
};
