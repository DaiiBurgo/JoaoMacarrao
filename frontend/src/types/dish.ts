/**
 * Tipos para cardápio
 * João Macarrão - Sistema de Cardápio
 */

export interface Dish {
  id: number;
  name: string;
  description: string;
  price: number;
  image?: string;
  category_name?: string;
  category: number;
  rating?: number;    // Alias para average_rating para compatibilidade
  prepTime?: string;  // Tempo de preparo estimado (não vem da API)
  slug?: string;
  available: boolean;
  stock: number;
  is_vegetarian?: boolean;
  is_vegan?: boolean;
  is_gluten_free?: boolean;
  average_rating?: number;
  reviews_count?: number;
  ingredients?: string[];
  allergens?: string[];
}