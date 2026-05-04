import React, { useEffect } from 'react';
import { View, Text, ScrollView, SafeAreaView, StatusBar } from 'react-native';
import { useHabitStore } from '../../store/useHabitStore';
import { HabitCard } from '../../components/HabitCard';

export default function MomentumHome() {
  const { habits, identityStatement, identityScore, toggleHabitStatus, loadHabits } = useHabitStore();

  useEffect(() => {
    loadHabits();
  }, [loadHabits]);

  return (
    <SafeAreaView className="flex-1 bg-black">
      <StatusBar barStyle="light-content" />
      <ScrollView className="flex-1 px-6 pt-12" contentContainerStyle={{ paddingBottom: 40 }}>
        
        {/* Header Section */}
        <View className="mb-14 mt-8">
          <Text className="text-white text-[42px] leading-[48px] font-light mb-10">
            {identityStatement}
          </Text>
          
          <View className="w-full max-w-[320px]">
            <View className="flex-row items-center justify-between mb-2">
              <Text className="text-gray-300 text-xs uppercase tracking-[0.15em] font-semibold">
                Daily Identity Score
              </Text>
              <Text className="text-[#86af99] text-xs font-semibold tracking-wider">
                {identityScore}%
              </Text>
            </View>

            {/* Progress Bar Container */}
            <View className="w-full h-[2px] bg-[#2a2a2a] rounded-full overflow-hidden">
              <View
                className="h-full bg-[#1b4332] rounded-full"
                style={{ width: `${identityScore}%` }}
              />
            </View>
          </View>
        </View>

        {/* Content Section */}
        <View className="flex-col gap-4">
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
