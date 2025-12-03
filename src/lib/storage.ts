import { MMKV } from 'react-native-mmkv';

export const storage = new MMKV();

export const storageKeys = {
  AUTH_TOKEN: 'auth_token',
  USER_DATA: 'user_data',
  WALLET_ADDRESS: 'wallet_address',
} as const;
