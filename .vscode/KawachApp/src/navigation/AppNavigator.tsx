import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAppStore } from '../store/useAppStore';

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

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="ProfileSetup" component={ProfileSetupScreen} />
        <Stack.Screen name="Main" component={HomeScreen} />
        <Stack.Screen name="SOSActive" component={SOSActiveScreen} options={{ animation: 'slide_from_bottom' }} />
        <Stack.Screen name="FakeCall" component={FakeCallScreen} options={{ animation: 'slide_from_bottom' }} />
        <Stack.Screen name="LiveTrack" component={LiveTrackScreen} options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="TravelMode" component={TravelModeScreen} options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="VoiceMode" component={VoiceModeScreen} options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="ProofLocker" component={ProofLockerScreen} options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="Settings" component={SettingsScreen} options={{ animation: 'slide_from_right' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
