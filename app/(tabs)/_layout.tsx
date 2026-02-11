import { ArticlesIcon } from '@/components/icons/ArticlesIcon';
import { GoalsIcon } from '@/components/icons/GoalsIcon';
import { ListsIcon } from '@/components/icons/ListsIcon';
import { NotesIcon } from '@/components/icons/NotesIcon';
import SolidTabBarBackground from '@/components/ui/SolidTabBarBackground';
import { Colors } from '@/constants/Colors';
import { Tabs } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';

export default function TabLayout() {

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors['light'].tint,
        headerShown: false,
        tabBarBackground: SolidTabBarBackground,
        tabBarLabelStyle: {
          fontSize: 12,
          lineHeight: 16
        },
        tabBarStyle: Platform.select({
          ios: {
            position: 'absolute',
          },
          default: {
          },
        }),
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Notes',
          tabBarIcon: ({ focused }) => <NotesIcon isActive={focused} />,
        }}
      />
      <Tabs.Screen
        name="lists"
        options={{
          title: 'Lists',
          tabBarIcon: ({ focused }) => <ListsIcon isActive={focused} />,
        }}
      />
      <Tabs.Screen
        name="goals"
        options={{
          title: 'Goals',
          tabBarIcon: ({ focused }) => <GoalsIcon isActive={focused} />,
        }}
      />
      <Tabs.Screen
        name="articles"
        options={{
          title: 'Articles',
          tabBarIcon: ({ focused }) => <ArticlesIcon isActive={focused} />,
        }}
      />
    </Tabs>
  );
}
