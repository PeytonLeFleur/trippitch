// TripPitch Type Definitions

import { CategoryId } from '../constants/theme';

// User type from Supabase
export interface User {
  id: string;
  email: string;
  display_name: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

// Trip type
export interface Trip {
  id: string;
  user_id: string;
  name: string;
  destination: string | null;
  start_date: string | null; // ISO date string
  end_date: string | null; // ISO date string
  pitch: string | null;
  cover_image_url: string | null;
  people_count: number; // 1-6
  share_slug: string | null;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

// Trip item (expense) type
export interface TripItem {
  id: string;
  trip_id: string;
  category: CategoryId;
  name: string;
  price: number; // Decimal as number
  notes: string | null;
  sort_order: number;
  created_at: string;
}

// Trip with items (joined data)
export interface TripWithItems extends Trip {
  items: TripItem[];
}

// Category totals for display
export interface CategoryTotal {
  category: CategoryId;
  total: number;
  perPerson: number;
  itemCount: number;
}

// Trip summary for calculations
export interface TripSummary {
  totalCost: number;
  perPersonCost: number;
  categoryTotals: CategoryTotal[];
  peopleCount: number;
}

// Form types for creating/editing
export interface CreateTripInput {
  name: string;
  destination?: string;
  start_date?: string;
  end_date?: string;
  pitch?: string;
  cover_image_url?: string;
  people_count: number;
}

export interface UpdateTripInput extends Partial<CreateTripInput> {
  is_published?: boolean;
}

export interface CreateTripItemInput {
  trip_id: string;
  category: CategoryId;
  name: string;
  price: number;
  notes?: string;
  sort_order?: number;
}

export interface UpdateTripItemInput extends Partial<Omit<CreateTripItemInput, 'trip_id'>> {}

// Auth types
export interface AuthState {
  user: User | null;
  session: any | null;
  loading: boolean;
  initialized: boolean;
}

// Navigation types (for expo-router)
export type RootStackParamList = {
  '(tabs)': undefined;
  'trip/[id]': { id: string };
  'trip/create': undefined;
  'trip/[id]/edit': { id: string };
  'trip/[id]/item/add': { id: string };
  'trip/[id]/item/[itemId]': { id: string; itemId: string };
  'auth/sign-in': undefined;
  'auth/sign-up': undefined;
};

// API Response types
export interface ApiResponse<T> {
  data: T | null;
  error: Error | null;
}
