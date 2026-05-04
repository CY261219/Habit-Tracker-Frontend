import React, { useEffect } from 'react';
import { View, Text, ScrollView, SafeAreaView } from 'react-native';
import { useHabitStore } from '../../store/useHabitStore';
import { HabitCard } from '../../components/HabitCard';

export default function Dashboard() {
  const { habits, identityStatement, identityScore, toggleHabitStatus, loadHabits } = useHabitStore();

  useEffect(() => {
    loadHabits();
  }, [loadHabits]);

  return (
    <SafeAreaView className="flex-1 bg-black">
      <ScrollView className="flex-1 px-5 pt-8">
        
        {/* Header Section */}
        <View className="mb-8">
          <Text className="text-gray-400 text-sm mb-1 uppercase tracking-wider">Identity</Text>
          <Text className="text-white text-3xl font-bold mb-4">{identityStatement}</Text>
          
          <View className="flex-row items-center justify-between mb-2">
            <Text className="text-gray-400">Identity Score</Text>
            <Text className="text-white font-semibold">{identityScore}%</Text>
          </View>
          
          {/* Progress Bar Container */}
          <View className="w-full h-2 bg-neutral-900 rounded-full overflow-hidden">
            <View 
              className="h-full bg-forest rounded-full" 
              style={{ width: `${identityScore}%` }} 
            />
          </View>
        </View>

        {/* Execution Deck */}
        <View className="mb-6">
          <Text className="text-white text-xl font-semibold mb-4">Execution Deck</Text>
          {habits.map((habit) => (
            <HabitCard 
              key={habit.id} 
              habit={habit} 
              onToggle={toggleHabitStatus} 
            />
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
