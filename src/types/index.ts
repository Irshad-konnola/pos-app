export interface Category {
  id: string;
  name: string;
  icon: string; 
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  categoryId: string;
}

export interface CartItem extends MenuItem {
  cartId: string; // Unique ID for the cart entry (handling duplicates/variants)
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  date: Date;
  status: 'pending' | 'completed';
}