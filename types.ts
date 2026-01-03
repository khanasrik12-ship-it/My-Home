
export enum FoodCategory {
  VEGAN = 'Vegan',
  VEGETARIAN = 'Vegetarian',
  NON_VEGETARIAN = 'Non-Vegetarian'
}

export interface Dish {
  id: string;
  name: string;
  description: string;
  category: FoodCategory;
  imageUrl: string;
}

export interface PartnershipInquiry {
  companyName: string;
  location: string;
  interestedIn: 'Visiting Kolkata' | 'Flying Us to USA' | 'Direct Funding';
  message: string;
}
