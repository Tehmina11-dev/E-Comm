// Shared TypeScript types
export type Product = {
  id: string;
  name: string;
  price: string;
  category: string;
  description: string;
  image: string;
  rating: number;
  reviews: number;
};

export type User = {
  email: string;
  name?: string;
  isAdmin?: boolean;
};

export type FormErrors = {
  [key: string]: string | undefined;
};
