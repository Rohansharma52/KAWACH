import { Alert, Linking, Platform, PermissionsAndroid, Vibration } from 'react-native';
import Geolocation from '@react-native-community/geolocation';

export interface Contact {
  id: string;
  name: string;
  phone: string;
}

// Request location permission
export async function requestLocationPermission(): Promise<boolean> {
  if (Platform.OS === 'android') {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      { title: 'Location Permission', message: 'KAWACH needs location for SOS', buttonPositive: 'Allow' }
    );
    return granted === PermissionsAndroid.RESULTS.GRANTED;
  }
  return true;
}

// Get current location
export function getCurrentLocation(): Promise<{ lat: number; lng: number }> {
  return new Promise((resolve, reject) => {
    Geolocation.getCurrentPosition(
      pos => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      err => reject(err),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  });
}

// Send SMS via phone dialer (works without SMS permission)
export function sendSMSViaDialer(phone: string, message: string) {
  const encoded = encodeURIComponent(message);
  const url = Platform.OS === 'android'
    ? `sms:${phone}?body=${encoded}`
    : `sms:${phone}&body=${encoded}`;
  Linking.openURL(url).catch(() => {});
}

// Make phone call
export function makeCall(phone: string) {
  Linking.openURL(`tel:${phone}`).catch(() => {});
}

// Open Google Maps with location
export function openMaps(lat: number, lng: number) {
  Linking.openURL(`https://maps.google.com/?q=${lat},${lng}`).catch(() => {});
}

// Full SOS trigger
export async function triggerSOS(contacts: Contact[], sosMessage: string) {
  Vibration.vibrate([200, 100, 200, 100, 500], true);

  try {
    const hasLocation = await requestLocationPermission();
    let locationText = 'Location unavailable';
    let coords: { lat: number; lng: number } | null = null;

    if (hasLocation) {
      try {
        coords = await getCurrentLocation();
        locationText = `https://maps.google.com/?q=${coords.lat},${coords.lng}`;
      } catch {
        locationText = 'Could not fetch location';
      }
    }

    const fullMessage = `${sosMessage}${locationText}`;

    // Send SMS to all contacts
    if (contacts.length > 0) {
      // Open SMS for first contact (Android limitation - can't send multiple silently without permission)
      sendSMSViaDialer(contacts[0].phone, fullMessage);
    }

    return { success: true, locationText, coords };
  } catch (e) {
    return { success: false, locationText: '', coords: null };
  }
}

// Share location link
export async function getShareableLocation(): Promise<string> {
  const hasLocation = await requestLocationPermission();
  if (!hasLocation) return '';
  try {
    const coords = await getCurrentLocation();
    return `https://maps.google.com/?q=${coords.lat},${coords.lng}`;
  } catch {
    return '';
  }
}
