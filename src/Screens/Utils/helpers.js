import {Platform} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import messaging from '@react-native-firebase/messaging';
import {check, request, PERMISSIONS, RESULTS} from 'react-native-permissions';
import apiConfig from '../API/Apiconfig';
import { patchRequest } from '../API/ApiCall';

export const requestNotificationPermission = async () => {
  try {
    if (Platform.OS === 'android') {
      const permission = await check(PERMISSIONS.ANDROID.POST_NOTIFICATIONS);

      if (permission === RESULTS.DENIED || permission === RESULTS.BLOCKED) {
        const result = await request(PERMISSIONS.ANDROID.POST_NOTIFICATIONS);
        return result === RESULTS.GRANTED;
      }
      return permission === RESULTS.GRANTED;
    } else if (Platform.OS === 'ios') {
      const authStatus = await messaging().requestPermission();
      return (
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL
      );
    }
  } catch (error) {
    console.error('Notification permission error:', error);
    return false;
  }
};

export const checkToken = async () => {
  const hasPermission = await requestNotificationPermission();
  if (hasPermission) {
    const fcmToken = await messaging().getToken();
    const token = await AsyncStorage.getItem('authToken');
    const role = await AsyncStorage.getItem('userRole');
    if (fcmToken) {
      await AsyncStorage.setItem('fcmToken', fcmToken);
      await postFCM(fcmToken, role);
    } else {
      console.log('No FCM token found.');
    }
  } else {
    console.log('Notification permissions not granted.');
  }
};

const postFCM = async (fcmToken, role) => {
  try {
    const token = await AsyncStorage.getItem('authToken');
    const obj = {fcmToken};
    const normalizedRole = role?.toLowerCase();
    if (normalizedRole === 'admin') {
      const res = await patchRequest(
        `${apiConfig.BASE_URL}admin/user/update-fcm-token`,
        obj,
        {headers: {Authorization: `Bearer ${token}`}},
      );
      return res;
    }

    if (normalizedRole === 'technician') {
      const res = await patchRequest(
        `${apiConfig.BASE_URL}admin/technicians/update-fcm-token`,
        obj,
        {headers: {Authorization: `Bearer ${token}`}},
      );
      return res;
    }

    console.warn('Invalid role detected, skipping FCM token update:', normalizedRole);
  } catch (error) {
    console.error('Error sending FCM token:', error.response);
  }
};
