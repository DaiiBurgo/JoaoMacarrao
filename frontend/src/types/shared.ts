/**
 * Tipos compartilhados do sistema
 * João Macarrão - Frontend
 */

// Tipo base para pratos
export interface BaseDish {
  id: number;
  name: string;
  description: string;
  price: number;
  image?: string;
  category_name?: string;
  category?: string;  // Para compatibilidade com componentes
  rating?: number;    // Alias para average_rating
  prepTime?: string;  // Tempo de preparo estimado
  category_id?: number;
  slug?: string;
  available?: boolean;
  vegetarian?: boolean;
  stock?: number;
  is_available?: boolean;
  average_rating?: number;
  reviews_count?: number;
}

// Tipos para sistema de pedidos
export interface OrderItem {
  id?: number;
  dish_id: number;
  dish_name?: string;
  quantity: number;
  unit_price: number;
  subtotal: number;
  notes?: string;
}

export interface Order {
  id?: number;
  items: OrderItem[];
  total: number;
  status?: string;
  payment_status?: string;
  payment_method?: string;
  created_at?: string;
  notes?: string;
}

export interface OrderCreateData {
  items: {
    dish_id: number;
    quantity: number;
    notes?: string;
  }[];
  payment_method: string;
  notes?: string;
}