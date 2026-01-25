import * as SecureStore from 'expo-secure-store';

export const secureStorage = {
  getItem: async (name) => {
    const value = await SecureStore.getItemAsync(name);
    return value;
  },
  setItem: async (name, value) => {
    await SecureStore.setItemAsync(name, value);
  },
  removeItem: async (name) => {
    await SecureStore.deleteItemAsync(name);
  },
};
