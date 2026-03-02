import { create } from 'zustand';
import { User, Trip, TripItem, TripWithItems } from '../types';
import { supabase } from '../lib/supabase';

// Auth Store
interface AuthStore {
  user: User | null;
  session: any | null;
  loading: boolean;
  initialized: boolean;
  setUser: (user: User | null) => void;
  setSession: (session: any | null) => void;
  setLoading: (loading: boolean) => void;
  setInitialized: (initialized: boolean) => void;
  signOut: () => Promise<void>;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  session: null,
  loading: true,
  initialized: false,
  setUser: (user) => set({ user }),
  setSession: (session) => set({ session }),
  setLoading: (loading) => set({ loading }),
  setInitialized: (initialized) => set({ initialized }),
  signOut: async () => {
    await supabase.auth.signOut();
    set({ user: null, session: null });
  },
}));

// Trips Store
interface TripsStore {
  trips: Trip[];
  currentTrip: TripWithItems | null;
  loading: boolean;
  error: string | null;
  setTrips: (trips: Trip[]) => void;
  setCurrentTrip: (trip: TripWithItems | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  addTrip: (trip: Trip) => void;
  updateTrip: (id: string, updates: Partial<Trip>) => void;
  removeTrip: (id: string) => void;
  addTripItem: (item: TripItem) => void;
  updateTripItem: (id: string, updates: Partial<TripItem>) => void;
  removeTripItem: (id: string) => void;
}

export const useTripsStore = create<TripsStore>((set, get) => ({
  trips: [],
  currentTrip: null,
  loading: false,
  error: null,
  setTrips: (trips) => set({ trips }),
  setCurrentTrip: (currentTrip) => set({ currentTrip }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  addTrip: (trip) => set((state) => ({ trips: [trip, ...state.trips] })),
  updateTrip: (id, updates) =>
    set((state) => ({
      trips: state.trips.map((t) => (t.id === id ? { ...t, ...updates } : t)),
      currentTrip:
        state.currentTrip?.id === id
          ? { ...state.currentTrip, ...updates }
          : state.currentTrip,
    })),
  removeTrip: (id) =>
    set((state) => ({
      trips: state.trips.filter((t) => t.id !== id),
      currentTrip: state.currentTrip?.id === id ? null : state.currentTrip,
    })),
  addTripItem: (item) =>
    set((state) => {
      if (!state.currentTrip || state.currentTrip.id !== item.trip_id) {
        return state;
      }
      return {
        currentTrip: {
          ...state.currentTrip,
          items: [...state.currentTrip.items, item],
        },
      };
    }),
  updateTripItem: (id, updates) =>
    set((state) => {
      if (!state.currentTrip) return state;
      return {
        currentTrip: {
          ...state.currentTrip,
          items: state.currentTrip.items.map((i) =>
            i.id === id ? { ...i, ...updates } : i
          ),
        },
      };
    }),
  removeTripItem: (id) =>
    set((state) => {
      if (!state.currentTrip) return state;
      return {
        currentTrip: {
          ...state.currentTrip,
          items: state.currentTrip.items.filter((i) => i.id !== id),
        },
      };
    }),
}));

// UI Store (for modals, bottom sheets, etc.)
interface UIStore {
  isAddItemModalOpen: boolean;
  selectedCategory: string | null;
  setAddItemModalOpen: (open: boolean) => void;
  setSelectedCategory: (category: string | null) => void;
}

export const useUIStore = create<UIStore>((set) => ({
  isAddItemModalOpen: false,
  selectedCategory: null,
  setAddItemModalOpen: (isAddItemModalOpen) => set({ isAddItemModalOpen }),
  setSelectedCategory: (selectedCategory) => set({ selectedCategory }),
}));
