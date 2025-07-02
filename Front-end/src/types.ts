// src/types.ts

export interface Activity {
  id: string | number;
  title: string;
  category: string;
  location: string;
  time: string;
  instructor: string;
  rating: number;
  price: number;
  image: string;
  spots: number;
  totalSpots: number;
  tags: string[];
}
