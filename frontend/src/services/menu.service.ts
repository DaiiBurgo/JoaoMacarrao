/**
 * Serviço de API para cardápio
 * João Macarrão - Sistema de Cardápio
 */
import axios from 'axios';
import type { Dish } from '../types/dish';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';
const BASE_URL = import.meta.env.VITE_BASE_URL || 'http://localhost:8000';

/**
 * Adiciona URL base às imagens dos pratos
 */
const addImageUrls = (dishes: Dish | Dish[]): Dish | Dish[] => {
  const processImage = (dish: Dish) => {
    if (dish.image) {
      dish.image = dish.image.startsWith('http') ? dish.image : `${BASE_URL}${dish.image}`;
    }
    return dish;
  };

  return Array.isArray(dishes) ? dishes.map(processImage) : processImage(dishes);
};

export const menuService = {
  /**
   * Lista todos os pratos
   */
  async getDishes(params?: {
    category?: number;
    available?: boolean;
    vegetarian?: boolean;
    search?: string;
    ordering?: string;
  }): Promise<Dish[]> {
    const response = await axios.get(`${API_URL}/menu/dishes/`, { params });
    return addImageUrls(response.data) as Dish[];
  },

  /**
   * Lista pratos disponíveis (em estoque)
   */
  async getAvailableDishes(params?: {
    category?: number;
    vegetarian?: boolean;
    search?: string;
    ordering?: string;
  }): Promise<Dish[]> {
    const response = await axios.get(`${API_URL}/menu/dishes/available/`, { params });
    return addImageUrls(response.data) as Dish[];
  },

  /**
   * Busca prato por ID
   */
  async getDishById(id: number): Promise<Dish> {
    const response = await axios.get(`${API_URL}/menu/dishes/${id}/`);
    return addImageUrls(response.data) as Dish;
  },

  /**
   * Lista pratos por categoria
   */
  async getDishesByCategory(categoryId: number): Promise<Dish[]> {
    const response = await axios.get(`${API_URL}/menu/categories/${categoryId}/`);
    return addImageUrls(response.data.dishes) as Dish[];
  }
};