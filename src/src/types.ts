import { ReactNode } from "react";

export interface Service {
  id: string;
  icon: ReactNode;
  title: string;
  desc: string;
  longDesc?: string;
  image?: string;
  features?: string[];
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  specs?: { [key: string]: string };
  rating: number;
  reviews: number;
  stock: "In Stock" | "Out of Stock";
  tags?: string[];
  colors?: string[];
  images?: string[];
  brandLogo?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  image: string;
  category: string;
  tags?: string[];
}
