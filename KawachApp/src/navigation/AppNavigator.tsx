import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text } from 'react-native';

import SplashScreen from '../screens/SplashScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import LoginScreen from '../screens/LoginScreen';
import ProfileSetupScreen from '../screens/ProfileSetupScreen';
import HomeScreen from '../screens/HomeScreen';
import SOSActiveScreen from '../screens/SOSActiveScreen';
import FakeCallScreen from '../screens/FakeCallScreen';
import LiveTrackScreen from '../screens/LiveTrackScreen';
import TravelModeScreen from '../screens/TravelModeScreen';
import VoiceModeScreen from '../screens/VoiceModeScreen';
import ProofLockerScreen from '../screens/ProofLockerScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function TabIcon({ emoji, label, focused }: { emoji: string; label: string; focused: boolean }) {
  return (
    <View style={{ alignItems: 'center', paddingTop: 4 }}>
      <Text style={{ fontSize: 22 }}>{emoji}</Text>
      <Text style={{
        fontSize: 10,
        color: focused ? '#00D4FF' : '#4A4A5A',
        marginTop: 2,
        fontWeight: focused ? '700' : '400',
      }}>{label}</Text>
    </View>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#0D0D14',
          borderTopColor: '#1E1E2E',
          borderTopWidth: 1,
          height: 72,
          paddingBottom: 0,
        },
        tabBarShowLabel: false,
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen}
        options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="🏠" label="Home" focused={focused} /> }} />
      <Tab.Screen name="LiveTrack" component={LiveTrackScreen}
        options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="📍" label="Track" focused={focused} /> }} />
      <Tab.Screen name="TravelMode" component={TravelModeScreen}
        options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="🚕" label="Travel" focused={focused} /> }} />
      <Tab.Screen name="ProofLocker" component={ProofLockerScreen}
        options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="🔒" label="Locker" focused={focused} /> }} />
      <Tab.Screen name="Settings" component={SettingsScreen}
        options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="⚙️" label="Settings" focused={focused} /> }} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="ProfileSetup" component={ProfileSetupScreen} />
        <Stack.Screen name="Main" component={MainTabs} />
        <Stack.Screen name="SOSActive" component={SOSActiveScreen} options={{ animation: 'slide_from_bottom' }} />
        <Stack.Screen name="FakeCall" component={FakeCallScreen} options={{ animation: 'slide_from_bottom' }} />
        <Stack.Screen name="VoiceMode" component={VoiceModeScreen} options={{ animation: 'slide_from_right' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
