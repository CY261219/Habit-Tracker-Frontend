import React from 'react';
import { View, Text, ScrollView, SafeAreaView, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useHabitStore } from '../../store/useHabitStore';

export default function Library() {
  const { habits } = useHabitStore();

  return (
    <SafeAreaView className="flex-1 bg-black">
      <ScrollView className="flex-1 px-5 pt-8">
        
        <View className="mb-8">
          <Text className="text-white text-3xl font-bold mb-2">Habit Studio</Text>
          <Text className="text-gray-400">Manage your active protocols.</Text>
        </View>

        <View className="mb-8">
          {habits.map((habit) => (
            <View 
              key={habit.id} 
              className="bg-neutral-900 rounded-2xl p-4 mb-3 flex-row justify-between items-center"
            >
              <View className="flex-1">
                <Text className="text-white text-lg font-medium mb-1">{habit.title}</Text>
                {habit.emergencyTitle && (
                  <Text className="text-gray-500 text-sm">Fallback: {habit.emergencyTitle}</Text>
                )}
              </View>
              <Pressable className="p-2">
                <Ionicons name="chevron-forward" size={20} color="#6b7280" />
              </Pressable>
            </View>
          ))}
        </View>

        <Pressable className="w-full py-4 rounded-2xl items-center justify-center border border-gray-500">
          <Text className="text-white text-lg font-medium">Add New Habit</Text>
        </Pressable>

      </ScrollView>
    </SafeAreaView>
  );
}
