import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

/**
 * Auth-session storage in the iOS Keychain / Android Keystore.
 * Values are chunked because SecureStore entries are size-limited (~2 KB)
 * and Supabase sessions can be larger. Web falls back to localStorage.
 */
const CHUNK = 1800;
const OPTS: SecureStore.SecureStoreOptions = {
  keychainAccessible: SecureStore.AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY,
};
const k = (key: string) => key.replace(/[^A-Za-z0-9._-]/g, '_');

async function remove(key: string) {
  const n = Number((await SecureStore.getItemAsync(`${k(key)}.n`, OPTS)) ?? 0);
  await Promise.all(
    Array.from({ length: n }, (_, i) => SecureStore.deleteItemAsync(`${k(key)}.${i}`, OPTS)),
  );
  await SecureStore.deleteItemAsync(`${k(key)}.n`, OPTS);
}

const native = {
  async getItem(key: string) {
    const n = await SecureStore.getItemAsync(`${k(key)}.n`, OPTS);
    if (n === null) return null;
    const parts = await Promise.all(
      Array.from({ length: Number(n) }, (_, i) => SecureStore.getItemAsync(`${k(key)}.${i}`, OPTS)),
    );
    return parts.some((p) => p === null) ? null : parts.join('');
  },
  async setItem(key: string, value: string) {
    await remove(key);
    const chunks = value.match(new RegExp(`[\\s\\S]{1,${CHUNK}}`, 'g')) ?? [''];
    await Promise.all(chunks.map((c, i) => SecureStore.setItemAsync(`${k(key)}.${i}`, c, OPTS)));
    await SecureStore.setItemAsync(`${k(key)}.n`, String(chunks.length), OPTS);
  },
  removeItem: remove,
};

const web = {
  getItem: async (key: string) => globalThis.localStorage?.getItem(key) ?? null,
  setItem: async (key: string, value: string) => globalThis.localStorage?.setItem(key, value),
  removeItem: async (key: string) => globalThis.localStorage?.removeItem(key),
};

export const secureStorage = Platform.OS === 'web' ? web : native;
