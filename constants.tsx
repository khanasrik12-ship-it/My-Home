
import React from 'react';
import { Dish, FoodCategory } from './types';

export const BENGALI_DISHES: Dish[] = [
  {
    id: '1',
    name: 'Shorshe Ilish',
    description: 'The crown jewel of Bengali cuisine. Hilsa fish cooked in a rich mustard and poppy seed paste.',
    category: FoodCategory.NON_VEGETARIAN,
    imageUrl: 'https://picsum.photos/seed/ilish/600/400'
  },
  {
    id: '2',
    name: 'Mochar Ghonto',
    description: 'A traditional dry curry made from banana blossoms, coconut, and roasted spices. Completely plant-based.',
    category: FoodCategory.VEGAN,
    imageUrl: 'https://picsum.photos/seed/mocha/600/400'
  },
  {
    id: '3',
    name: 'Dhokar Dalna',
    description: 'Spiced lentil cakes (Dhoka) fried and simmered in a fragrant ginger-cumin gravy.',
    category: FoodCategory.VEGETARIAN,
    imageUrl: 'https://picsum.photos/seed/dhoka/600/400'
  },
  {
    id: '4',
    name: 'Kosha Mangso',
    description: 'Slow-cooked mutton in a thick, dark, spicy gravy. An explosion of traditional Bengali flavors.',
    category: FoodCategory.NON_VEGETARIAN,
    imageUrl: 'https://picsum.photos/seed/mutton/600/400'
  },
  {
    id: '5',
    name: 'Cholar Dal',
    description: 'Bengal gram lentils cooked with coconut chunks and ghee (can be veganized). A staple for celebrations.',
    category: FoodCategory.VEGETARIAN,
    imageUrl: 'https://picsum.photos/seed/dal/600/400'
  },
  {
    id: '6',
    name: 'Aloo Posto',
    description: 'Diced potatoes cooked in a thick poppy seed paste. Simple, rustic, and incredibly satisfying.',
    category: FoodCategory.VEGAN,
    imageUrl: 'https://picsum.photos/seed/posto/600/400'
  }
];

export const COLORS = {
  primary: '#8b0000', // Deep Bengali Red
  secondary: '#d97706', // Mustard Gold
  accent: '#1e3a8a', // Corporate Blue for US contrast
  bg: '#fffaf0' // Warm Ivory
};
