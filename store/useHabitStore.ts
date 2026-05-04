import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type HabitStatus = 'Pending' | 'Done' | 'Emergency';

export interface Habit {
  id: string;
  title: string;
  duration?: string;
  emergencyTitle: string;
  status: HabitStatus;
  icon?: string;
}

interface HabitState {
  habits: Habit[];
  identityStatement: string;
  identityScore: number;
  toggleHabitStatus: (id: string, newStatus?: HabitStatus) => void;
  addHabit: (habit: Omit<Habit, 'id'>) => void;
  loadHabits: () => Promise<void>;
}

const initialHabits: Habit[] = [
  {
    id: '1',
    title: 'Deep Work',
    duration: '4 Hours',
    emergencyTitle: 'Work for 5 mins',
    status: 'Pending',
    icon: 'scan-outline',
  },
  {
    id: '2',
    title: 'Morning Meditation',
    emergencyTitle: 'Breathe for 1 min',
    status: 'Done',
    icon: 'checkmark-circle-outline',
  },
  {
    id: '3',
    title: 'Physical Exercise',
    emergencyTitle: '10 Pushups',
    status: 'Emergency',
    icon: 'fitness-outline',
  },
];

export const useHabitStore = create<HabitState>((set) => ({
  habits: initialHabits,
  identityStatement: 'I am a consistent writer',
  identityScore: 66,
  loadHabits: async () => {
    try {
      const storedHabits = await AsyncStorage.getItem('momentum-habits');
      if (storedHabits) {
        set({ habits: JSON.parse(storedHabits) });
      }
    } catch (e) {
      console.error('Failed to load habits', e);
    }
  },
  toggleHabitStatus: (id, newStatus) =>
    set((state) => {
      const updatedHabits: Habit[] = state.habits.map((habit) => {
        if (habit.id === id) {
          if (newStatus) {
            return { ...habit, status: newStatus };
          }
          return { ...habit, status: habit.status === 'Done' ? 'Pending' : 'Done' };
        }
        return habit;
      });
      AsyncStorage.setItem('momentum-habits', JSON.stringify(updatedHabits)).catch(e => console.error(e));
      return { habits: updatedHabits };
    }),
  addHabit: (habitData) =>
    set((state) => {
      const newHabit = { ...habitData, id: Date.now().toString() };
      const updatedHabits = [...state.habits, newHabit];
      AsyncStorage.setItem('momentum-habits', JSON.stringify(updatedHabits)).catch(e => console.error(e));
      return { habits: updatedHabits };
    }),
}));
