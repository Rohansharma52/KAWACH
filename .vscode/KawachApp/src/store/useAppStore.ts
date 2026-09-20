import { create } from 'zustand';

export interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
}

interface AppState {
  isOnboarded: boolean;
  isLoggedIn: boolean;
  isProfileDone: boolean;
  userName: string;
  phone: string;
  gender: string;
  emergencyContacts: EmergencyContact[];
  sosMessage: string;
  shakeSOSEnabled: boolean;
  voiceSOSEnabled: boolean;
  voiceKeyword: string;
  sosActive: boolean;

  setOnboarded: (v: boolean) => void;
  setLoggedIn: (v: boolean) => void;
  setProfileDone: (v: boolean) => void;
  setUserName: (n: string) => void;
  setPhone: (p: string) => void;
  setGender: (g: string) => void;
  setEmergencyContacts: (c: EmergencyContact[]) => void;
  setSosMessage: (m: string) => void;
  setShakeSOS: (v: boolean) => void;
  setVoiceSOS: (v: boolean) => void;
  setVoiceKeyword: (k: string) => void;
  setSosActive: (v: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  isOnboarded: false,
  isLoggedIn: false,
  isProfileDone: false,
  userName: '',
  phone: '',
  gender: '',
  emergencyContacts: [],
  sosMessage: '🚨 EMERGENCY! I need help. My live location: ',
  shakeSOSEnabled: true,
  voiceSOSEnabled: true,
  voiceKeyword: 'help',
  sosActive: false,

  setOnboarded: (v) => set({ isOnboarded: v }),
  setLoggedIn: (v) => set({ isLoggedIn: v }),
  setProfileDone: (v) => set({ isProfileDone: v }),
  setUserName: (n) => set({ userName: n }),
  setPhone: (p) => set({ phone: p }),
  setGender: (g) => set({ gender: g }),
  setEmergencyContacts: (c) => set({ emergencyContacts: c }),
  setSosMessage: (m) => set({ sosMessage: m }),
  setShakeSOS: (v) => set({ shakeSOSEnabled: v }),
  setVoiceSOS: (v) => set({ voiceSOSEnabled: v }),
  setVoiceKeyword: (k) => set({ voiceKeyword: k }),
  setSosActive: (v) => set({ sosActive: v }),
}));
