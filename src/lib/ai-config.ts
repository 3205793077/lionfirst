/**
 * AI 辅助配置（可选）。
 *
 * 默认完全离线：不填任何东西就不会产生任何网络请求。
 * 想用大模型做笔记整理、单元自测、错题复盘，可以自己填 Base URL + API Key。
 *
 * 安全约定：
 * - Base URL 与模型名不算秘密，存 AsyncStorage；
 * - API Key 存 SecureStore（系统钥匙串 / Keychain）；
 * - Web 端没有钥匙串，退回 AsyncStorage，并在界面上明确提示。
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const CONFIG_KEY = 'study-hub:ai-config:v1';
const SECRET_KEY = 'studyhub_ai_api_key';

export interface AiConfig {
  /** 接口地址，形如 https://api.example.com/v1 */
  baseUrl: string;
  /** 模型名 */
  model: string;
  /** 是否启用 AI 能力 */
  enabled: boolean;
}

export const DEFAULT_AI_CONFIG: AiConfig = {
  baseUrl: '',
  model: 'gpt-4o-mini',
  enabled: false,
};

/** Web 没有系统钥匙串，用普通存储兜底 */
const secureAvailable = Platform.OS !== 'web';

export function secureStorageHint(): string {
  return secureAvailable
    ? 'Key 存在系统钥匙串（SecureStore）里，不进普通偏好存储。'
    : '当前平台（Web）没有系统钥匙串，Key 暂存在浏览器本地存储里。';
}

export async function readAiConfig(): Promise<AiConfig> {
  try {
    const raw = await AsyncStorage.getItem(CONFIG_KEY);
    const parsed = raw ? (JSON.parse(raw) as Partial<AiConfig>) : {};
    return { ...DEFAULT_AI_CONFIG, ...parsed };
  } catch {
    return DEFAULT_AI_CONFIG;
  }
}

export async function writeAiConfig(config: AiConfig): Promise<void> {
  await AsyncStorage.setItem(CONFIG_KEY, JSON.stringify(config));
}

export async function readApiKey(): Promise<string> {
  try {
    if (secureAvailable) {
      const value = await SecureStore.getItemAsync(SECRET_KEY);
      return value ?? '';
    }
    const value = await AsyncStorage.getItem(SECRET_KEY);
    return value ?? '';
  } catch {
    return '';
  }
}

export async function writeApiKey(rawKey: string): Promise<void> {
  const key = rawKey.trim();
  if (!key) {
    await deleteApiKey();
    return;
  }
  if (secureAvailable) {
    await SecureStore.setItemAsync(SECRET_KEY, key);
  } else {
    await AsyncStorage.setItem(SECRET_KEY, key);
  }
}

export async function deleteApiKey(): Promise<void> {
  try {
    if (secureAvailable) {
      await SecureStore.deleteItemAsync(SECRET_KEY);
    } else {
      await AsyncStorage.removeItem(SECRET_KEY);
    }
  } catch {
    // 忽略：清不掉也不影响主流程
  }
}
