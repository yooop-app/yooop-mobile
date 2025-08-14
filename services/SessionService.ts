import { getGenericPassword, resetGenericPassword, setGenericPassword } from 'react-native-keychain';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { User } from '../models';

const setAccessToken = async (token: string) => {
  try {
    await setGenericPassword('AccessToken', token, { service: 'AccessToken' });
  } catch (error) {
    console.log('Error storing token:', error);
  }
};

const getAccessToken = async () => {
  try {
    const credentials = await getGenericPassword({ service: 'AccessToken' });
    if (credentials && credentials.password) {
      return credentials.password;
    } else {
      return null;
    }
  } catch (error) {
    console.log('Error retrieving token:', error);
    return null;
  }
};

const setUserSession = async (user: User) => {
  try {
    await setGenericPassword('UserSession', JSON.stringify(user), { service: 'UserSession' });
  } catch (error) {
    console.log('Error storing user session:', error);
  }
};

const getUserSession = async () => {
  try {
    const credentials = await getGenericPassword({ service: 'UserSession' });
    if (credentials && credentials.password) {
      return JSON.parse(credentials.password);
    } else {
      return null;
    }
  } catch (error) {
    console.log('Error retrieving user session:', error);
    return null;
  }
};

const storeItem = async (key: string, value: any) => {
  try {
    await AsyncStorage.setItem(key, typeof value === 'object' ? JSON.stringify(value) : value);
  } catch (error) {
    console.error('Error saving data to AsyncStorage:', error);
  }
};

const getStoredItem = async (key: string) => {
  try {
    const value = await AsyncStorage.getItem(key);
    if (value !== null) {
      return value && value.startsWith('{') ? JSON.parse(value) : value;
    }
    return null;
  } catch (error) {
    console.error('Error retrieving data from AsyncStorage:', error);
  }
};

const removeStoredItem = async (key: string) => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.error('Error removing data from AsyncStorage:', error);
  }
};

const storageContainsKey = async (key: string) => {
  try {
    const value = await AsyncStorage.getItem(key);
    return value !== null;
  } catch (error) {
    console.error('Error checking key existence in AsyncStorage:', error);
    return false;
  }
};

const clearStorage = async () => {
  try {
    await clearKeychain();
    await clearAsyncStorage();
  } catch (error) {
    console.log('Error clearing storage:', error);
  }
};

const clearKeychain = async () => {
  try {
    await resetGenericPassword();
    await resetGenericPassword({ service: 'AccessToken' });
    await resetGenericPassword({ service: 'UserSession' });
  } catch (error) {
    console.log('Error clearing Keychain', error);
  }
};

const clearAsyncStorage = async () => {
  try {
    await AsyncStorage.clear();
  } catch (error) {
    console.error('Error clearing AsyncStorage:', error);
  }
};

export const SessionService = {
  setAccessToken,
  getAccessToken,
  setUserSession,
  getUserSession,
  storeItem,
  getStoredItem,
  removeStoredItem,
  storageContainsKey,
  clearStorage,
  clearKeychain,
  clearAsyncStorage,
};
