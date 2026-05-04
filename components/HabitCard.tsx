import React from 'react';
import { View, Text, Pressable } from 'react-native';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { Habit, HabitStatus } from '../store/useHabitStore';

interface HabitCardProps {
  habit: Habit;
  onToggle: (id: string, newStatus?: HabitStatus) => void;
}

export const HabitCard: React.FC<HabitCardProps> = ({ habit, onToggle }) => {
  const isDone = habit.status === 'Done';
  const isEmergency = habit.status === 'Emergency';
  const isPending = habit.status === 'Pending';

  const handleDoneToggle = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (isDone) {
        onToggle(habit.id, 'Pending');
    } else {
        onToggle(habit.id, 'Done');
    }
  };

  const handleEmergencyToggle = () => {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      if (isEmergency) {
          onToggle(habit.id, 'Pending');
      } else {
          onToggle(habit.id, 'Emergency');
      }
  }

  if (isDone) {
    return (
      <View className="bg-[#1B4332] rounded-[32px] p-8 border border-[#1B4332] min-h-[160px] flex-col justify-center mb-4">
        <View className="flex-row justify-between items-center w-full">
          <View className="flex-row items-center gap-4">
            <Ionicons name="checkmark-circle" size={32} color="#FFFFFF" />
            <Text className="text-white text-2xl font-medium opacity-90">
              {habit.title}
            </Text>
          </View>
          <View className="bg-black/20 px-4 py-2 rounded-full">
            <Text className="text-[#a5d0b9] text-xs font-semibold uppercase tracking-widest">
              Completed
            </Text>
          </View>
        </View>
        <Pressable className="absolute inset-0 z-10" onPress={handleDoneToggle} />
      </View>
    );
  }

  if (isEmergency) {
    return (
      <View className="bg-[#becca3] rounded-[32px] p-8 border border-white/5 min-h-[160px] flex-col justify-between mb-4">
        <View className="flex-row justify-between items-start z-10">
          <View className="flex-row items-center gap-4">
            <Ionicons name={habit.icon as any || "fitness-outline"} size={32} color="#344022" />
            <View>
              <Text className="text-[#344022] text-2xl font-medium">
                {habit.title}
              </Text>
              {habit.emergencyTitle && (
                <Text className="text-[#344022]/70 text-sm mt-1">{habit.emergencyTitle}</Text>
              )}
            </View>
          </View>
          <View className="bg-white/30 px-3 py-1.5 rounded-full flex-row items-center gap-2">
            <View className="w-2 h-2 rounded-full bg-[#344022]" />
            <Text className="text-[#344022] text-xs font-semibold uppercase tracking-widest">
              Emergency Plan
            </Text>
          </View>
        </View>

        <View className="flex-row justify-end z-10 mt-8">
          <Pressable
            className="bg-transparent border border-[#344022]/30 px-8 py-3 rounded-full flex-row items-center justify-center"
            onPress={handleDoneToggle}
          >
            <Text className="text-[#344022] text-xs font-semibold uppercase tracking-widest">
              Mark Done
            </Text>
          </Pressable>
        </View>
      </View>
    );
  }

  // Pending State
  return (
    <View className="bg-[#1C1B1B] rounded-[32px] p-8 border border-white/10 relative overflow-hidden min-h-[160px] flex-col justify-between mb-4">
      <View className="flex-row justify-between items-start z-10">
        <View className="flex-row items-center gap-4">
          <Ionicons name={habit.icon as any || "scan-outline"} size={32} color="#c1c8c2" />
          <View>
            <Text className="text-white text-2xl font-medium">{habit.title}</Text>
            {habit.duration && (
              <Text className="text-[#c1c8c2] text-sm mt-1">{habit.duration}</Text>
            )}
            {habit.emergencyTitle && (
              <Text className="text-gray-500 text-sm mt-1">Fallback: {habit.emergencyTitle}</Text>
            )}
          </View>
        </View>
        <Pressable
          className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center bg-transparent active:bg-white/5"
          onPress={handleEmergencyToggle}
        >
          <Ionicons name="flash-outline" size={20} color="#c1c8c2" />
        </Pressable>
      </View>
      
      <View className="flex-row justify-end z-10 mt-8">
        <Pressable
          className="bg-[#1B4332] px-8 py-3 rounded-full flex-row items-center justify-center active:opacity-80"
          onPress={handleDoneToggle}
        >
          <Text className="text-white text-xs font-semibold uppercase tracking-widest">
            Done
          </Text>
        </Pressable>
      </View>
    </View>
  );
};
