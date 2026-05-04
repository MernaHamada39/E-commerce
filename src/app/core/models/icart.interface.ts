import { Product } from "./product.interface";

export interface Icart {
  status: string;
  numOfCartItems: number;
  cartId: string;
  data: Data;
}

export interface Data {
  _id: string;
  cartOwner: string;
  products: ProductElement[];
  createdAt: Data;
  updatedAt: Data;
  __v: number;
  totalCartPrice: number;
}

export interface ProductElement {
  count: number;
  _id: string;
  product: Product; 
  price: number;
}


