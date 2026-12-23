import { NETWORK_CONFIG } from '../config/network';
import { ApiNetworkProvider } from './apiProvider';
import { MockNetworkProvider } from './mockProvider';
import type { MinecraftNetworkProvider } from './networkProvider';

let cachedProvider: MinecraftNetworkProvider | null = null;

export function getNetworkProvider(): MinecraftNetworkProvider {
  if (!cachedProvider) {
    cachedProvider = NETWORK_CONFIG.apiBaseUrl
      ? new ApiNetworkProvider(NETWORK_CONFIG.apiBaseUrl)
      : new MockNetworkProvider();
  }
  return cachedProvider;
}
