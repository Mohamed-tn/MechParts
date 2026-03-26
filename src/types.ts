export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  role: 'admin' | 'user';
  createdAt: any;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  condition: 'new' | 'used' | 'refurbished';
  category: string;
  compatibility?: string;
  location?: string;
  images: string[];
  sellerId: string;
  sellerName: string;
  sellerPhone?: string;
  createdAt: any;
}

export interface Category {
  id: string;
  name: string;
}
