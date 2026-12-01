export type VeggieType = 'carrot' | 'potato' | 'apple' | 'cucumber' | 'paprika' | 'pumpkin' | 'tomato' | 'onion' | 'sweetpotato' | 'pear' | 'citrus' | 'mushroom' | 'cabbage' | 'radish' | 'corn' | 'eggplant' | 'strawberry';

export interface RescueItem {
  id: string;
  name: string;
  subtitle: string;
  type: VeggieType;
  emoji: string;
  sadFace: string;
  happyFace: string;
  farmLocation: string;
  farmerName: string;
  farmerMessage: string;
  reason: string; // 왜 못생겨졌을까요?
  tasteRating: string; // 당도 및 품질
  originalPrice: number;
  rescuePrice: number;
  discountRate: number;
  unit: string;
  targetBoxes: number;
  rescuedBoxes: number;
  urgency: '긴급' | '마감임박' | '오늘수확';
  carbonSavedPerUnit: number; // kg
  weightPerUnit: number; // kg
  tags: string[];
  recommendedRecipe: string;
}

export interface SubscriptionBox {
  id: string;
  title: string;
  recommendedFor: string;
  servings: string;
  description: string;
  price: number;
  weight: string;
  itemCount: string;
  isPopular?: boolean;
  benefits: string[];
  emoji: string;
}

export interface Recipe {
  id: string;
  title: string;
  author: string;
  authorBadge: string;
  veggieName: string;
  veggieEmoji: string;
  dishEmoji: string;
  description: string;
  prepTime: string;
  difficulty: '쉬움' | '보통' | '요리왕';
  likes: number;
  tags: string[];
  quote?: string;
  ingredients?: string;
  steps?: string[];
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progress: number; // 0 - 100
  unlockedDate?: string;
  requirement: string;
}

export interface CartItem {
  item: RescueItem;
  quantity: number;
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  realName?: string;
  title: string;
  favoriteVeggie: string;
  phone?: string;
  address?: string;
  password?: string;
  points?: number;
  impact?: UserImpact;
  badges?: Badge[];
  createdAt: string;
}

export interface UserImpact {
  userId?: string;
  name: string;
  title: string;
  totalRescuedKg: number;
  totalCarbonSavedKg: number;
  pineTreesPlanted: number;
  moneySavedKrw: number;
  rescuedMissionsCount: number;
  points: number;
}
