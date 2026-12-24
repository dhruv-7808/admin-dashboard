import { Injectable } from '@angular/core';
import { CategorySlice, Customer, Order, Product, StatCard } from './models';

@Injectable({ providedIn: 'root' })
export class MockDataService {
  getStats(): StatCard[] {
    return [
      {
        label: 'Total Revenue',
        value: 84210,
        decimals: 0,
        prefix: '$',
        delta: 12.4,
        deltaLabel: 'vs last month',
        icon: 'wallet',
        sparkline: [12, 18, 14, 22, 19, 28, 24, 32, 29, 38, 34, 42],
      },
      {
        label: 'Orders',
        value: 3218,
        decimals: 0,
        delta: 8.1,
        deltaLabel: 'vs last month',
        icon: 'shopping-bag',
        sparkline: [20, 22, 19, 24, 26, 23, 27, 25, 30, 28, 33, 31],
      },
      {
        label: 'New Customers',
        value: 1042,
        decimals: 0,
        delta: -3.2,
        deltaLabel: 'vs last month',
        icon: 'users',
        sparkline: [30, 28, 31, 27, 25, 26, 24, 22, 23, 20, 19, 18],
      },
      {
        label: 'Conversion Rate',
        value: 4.68,
        decimals: 2,
        suffix: '%',
        delta: 1.9,
        deltaLabel: 'vs last month',
        icon: 'trending-up',
        sparkline: [8, 10, 9, 12, 11, 13, 12, 15, 14, 16, 15, 17],
      },
    ];
  }

  getRevenueSeries(): { labels: string[]; revenue: number[]; target: number[] } {
    return {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      revenue: [31, 40, 35, 50, 49, 60, 70, 65, 78, 74, 82, 91],
      target: [28, 35, 38, 42, 46, 52, 58, 62, 66, 70, 74, 80],
    };
  }

  getCategoryBreakdown(): CategorySlice[] {
    return [
      { label: 'Electronics', value: 38, color: '#9FE817' },
      { label: 'Fashion', value: 26, color: '#3BD8FF' },
      { label: 'Home & Living', value: 18, color: '#7A8094' },
      { label: 'Beauty', value: 11, color: '#FF6B9D' },
      { label: 'Sports', value: 7, color: '#FFB037' },
    ];
  }

  getRecentOrders(): Order[] {
    const rows: Order[] = [
      { id: '#ORD-7841', customer: 'Ava Thompson', initials: 'AT', product: 'Wireless Headphones', date: 'Dec 22, 2026', amount: 129.0, status: 'Delivered' },
      { id: '#ORD-7840', customer: 'Liam Carter', initials: 'LC', product: 'Smart Watch Pro', date: 'Dec 22, 2026', amount: 249.5, status: 'Processing' },
      { id: '#ORD-7839', customer: 'Sophia Nguyen', initials: 'SN', product: 'Ceramic Mug Set', date: 'Dec 21, 2026', amount: 34.0, status: 'Delivered' },
      { id: '#ORD-7838', customer: 'Noah Patel', initials: 'NP', product: 'Running Shoes', date: 'Dec 21, 2026', amount: 89.99, status: 'Pending' },
      { id: '#ORD-7837', customer: 'Isabella Garcia', initials: 'IG', product: 'Leather Backpack', date: 'Dec 20, 2026', amount: 159.0, status: 'Cancelled' },
      { id: '#ORD-7836', customer: 'Mason Lee', initials: 'ML', product: 'Bluetooth Speaker', date: 'Dec 20, 2026', amount: 74.25, status: 'Delivered' },
      { id: '#ORD-7835', customer: 'Emma Rodriguez', initials: 'ER', product: 'Skincare Bundle', date: 'Dec 19, 2026', amount: 56.4, status: 'Processing' },
      { id: '#ORD-7834', customer: 'Lucas Kim', initials: 'LK', product: 'Yoga Mat', date: 'Dec 19, 2026', amount: 29.99, status: 'Delivered' },
    ];
    return rows;
  }

  getProducts(): Product[] {
    return [
      { id: 'P-001', name: 'Wireless Headphones', category: 'Electronics', price: 129.0, stock: 142, sales: 980, rating: 4.7, icon: 'cpu' },
      { id: 'P-002', name: 'Smart Watch Pro', category: 'Electronics', price: 249.5, stock: 64, sales: 612, rating: 4.5, icon: 'cpu' },
      { id: 'P-003', name: 'Leather Backpack', category: 'Fashion', price: 159.0, stock: 38, sales: 441, rating: 4.8, icon: 'shirt' },
      { id: 'P-004', name: 'Ceramic Mug Set', category: 'Home & Living', price: 34.0, stock: 210, sales: 823, rating: 4.3, icon: 'home' },
      { id: 'P-005', name: 'Running Shoes', category: 'Sports', price: 89.99, stock: 95, sales: 705, rating: 4.6, icon: 'dumbbell' },
      { id: 'P-006', name: 'Bluetooth Speaker', category: 'Electronics', price: 74.25, stock: 12, sales: 389, rating: 4.4, icon: 'cpu' },
      { id: 'P-007', name: 'Skincare Bundle', category: 'Beauty', price: 56.4, stock: 180, sales: 512, rating: 4.9, icon: 'sparkles' },
      { id: 'P-008', name: 'Yoga Mat', category: 'Sports', price: 29.99, stock: 5, sales: 298, rating: 4.2, icon: 'dumbbell' },
    ];
  }

  getCustomers(): Customer[] {
    return [
      { id: 'C-101', name: 'Ava Thompson', initials: 'AT', email: 'ava.thompson@example.com', orders: 24, spent: 3180.5, status: 'Active', joined: 'Mar 2025' },
      { id: 'C-102', name: 'Liam Carter', initials: 'LC', email: 'liam.carter@example.com', orders: 17, spent: 2140.0, status: 'Active', joined: 'Jun 2025' },
      { id: 'C-103', name: 'Sophia Nguyen', initials: 'SN', email: 'sophia.nguyen@example.com', orders: 31, spent: 4890.75, status: 'Active', joined: 'Jan 2025' },
      { id: 'C-104', name: 'Noah Patel', initials: 'NP', email: 'noah.patel@example.com', orders: 6, spent: 512.4, status: 'Inactive', joined: 'Sep 2026' },
      { id: 'C-105', name: 'Isabella Garcia', initials: 'IG', email: 'isabella.garcia@example.com', orders: 12, spent: 1760.2, status: 'Active', joined: 'Nov 2025' },
      { id: 'C-106', name: 'Mason Lee', initials: 'ML', email: 'mason.lee@example.com', orders: 9, spent: 980.0, status: 'Active', joined: 'Jul 2025' },
      { id: 'C-107', name: 'Emma Rodriguez', initials: 'ER', email: 'emma.rodriguez@example.com', orders: 3, spent: 215.6, status: 'Inactive', joined: 'Oct 2026' },
      { id: 'C-108', name: 'Lucas Kim', initials: 'LK', email: 'lucas.kim@example.com', orders: 19, spent: 2605.3, status: 'Active', joined: 'Apr 2025' },
    ];
  }
}
