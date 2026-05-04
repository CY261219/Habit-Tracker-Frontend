import React from 'react';
import { View, Text, Pressable } from 'react-native';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { Habit } from '../store/useHabitStore';

interface HabitCardProps {
  habit: Habit;
  onToggle: (id: string) => void;
}

export const HabitCard: React.FC<HabitCardProps> = ({ habit, onToggle }) => {
  const isDone = habit.status === 'Done';

  const handleToggle = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onToggle(habit.id);
  };

  return (
    <View
      className={`rounded-3xl p-5 mb-4 border ${
        isDone ? 'bg-forest/20 border-forest' : 'bg-neutral-900 border-neutral-800'
      }`}
    >
      <View className="flex-row justify-between items-center mb-4">
        <Text
          className={`text-xl font-semibold flex-1 ${
            isDone ? 'text-cream/80' : 'text-white'
          }`}
        >
          {habit.title}
        </Text>
        <Pressable
          className="p-2 bg-neutral-800 rounded-full"
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            // Handle emergency protocol logic here
            console.log('Emergency Protocol Triggered for:', habit.id);
          }}
        >
          <Ionicons name="flash-outline" size={20} color="#F5F5DC" />
        </Pressable>
      </View>
      
      {habit.emergencyTitle && (
        <Text className="text-gray-400 text-sm mb-4">
          Fallback: {habit.emergencyTitle}
        </Text>
      )}

      <Pressable
        className={`w-full py-4 rounded-2xl items-center justify-center ${
          isDone ? 'bg-forest' : 'bg-neutral-800'
        }`}
        onPress={handleToggle}
      >
        <Text className={`text-lg font-medium ${isDone ? 'text-white' : 'text-gray-300'}`}>
          {isDone ? 'Done' : 'Mark as Done'}
        </Text>
      </Pressable>
    </View>
  );
};
