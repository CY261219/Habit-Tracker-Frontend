import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Habit {
  id: string;
  title: string;
  emergencyTitle: string;
  status: 'Pending' | 'Done';
}

interface HabitState {
  habits: Habit[];
  identityStatement: string;
  identityScore: number;
  toggleHabitStatus: (id: string) => void;
  addHabit: (habit: Omit<Habit, 'id'>) => void;
  loadHabits: () => Promise<void>;
}

const initialHabits: Habit[] = [
  {
    id: '1',
    title: 'Lari 5km',
    emergencyTitle: 'Jalan 5 menit',
    status: 'Pending',
  },
  {
    id: '2',
    title: 'Menulis 500 kata',
    emergencyTitle: 'Buka laptop & tulis 1 kalimat',
    status: 'Done',
  },
];

export const useHabitStore = create<HabitState>((set) => ({
  habits: initialHabits,
  identityStatement: 'I am a consistent writer',
  identityScore: 87,
  loadHabits: async () => {
    try {
      const storedHabits = await AsyncStorage.getItem('zenith-habits');
      if (storedHabits) {
        set({ habits: JSON.parse(storedHabits) });
      }
    } catch (e) {
      console.error('Failed to load habits', e);
    }
  },
  toggleHabitStatus: (id) =>
    set((state) => {
      const updatedHabits = state.habits.map((habit) =>
        habit.id === id
          ? { ...habit, status: habit.status === 'Done' ? 'Pending' : 'Done' }
          : habit
      );
      AsyncStorage.setItem('zenith-habits', JSON.stringify(updatedHabits)).catch(e => console.error(e));
      return { habits: updatedHabits };
    }),
  addHabit: (habitData) =>
    set((state) => {
      const newHabit = { ...habitData, id: Date.now().toString() };
      const updatedHabits = [...state.habits, newHabit];
      AsyncStorage.setItem('zenith-habits', JSON.stringify(updatedHabits)).catch(e => console.error(e));
      return { habits: updatedHabits };
    }),
}));
