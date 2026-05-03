/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum Category {
  MEN = 'Men',
  WOMEN = 'Women',
  KIDS = 'Kids',
  ACCESSORIES = 'Accessories'
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: Category;
  basePrice: number;
  image: string;
  fabric: string;
  wholesaleTiers: WholesaleTier[];
  features: string[];
}

export interface WholesaleTier {
  minQuantity: number;
  unitPrice: number;
}

export interface InquiryForm {
  name: string;
  email: string;
  company?: string;
  message: string;
  productContext?: string;
}

export interface CustomOrder {
  fabricType: string;
  quantity: number;
  designDescription: string;
  file?: File;
}
