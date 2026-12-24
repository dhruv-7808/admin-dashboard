export interface StatCard {
  label: string;
  value: number;
  decimals: number;
  prefix?: string;
  suffix?: string;
  delta: number;
  deltaLabel: string;
  icon: string;
  sparkline: number[];
}

export type OrderStatus = 'Delivered' | 'Processing' | 'Pending' | 'Cancelled';

export interface Order {
  id: string;
  customer: string;
  initials: string;
  product: string;
  date: string;
  amount: number;
  status: OrderStatus;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  sales: number;
  rating: number;
  icon: string;
}

export interface CategorySlice {
  label: string;
  value: number;
  color: string;
}

export interface Customer {
  id: string;
  name: string;
  initials: string;
  email: string;
  orders: number;
  spent: number;
  status: 'Active' | 'Inactive';
  joined: string;
}
