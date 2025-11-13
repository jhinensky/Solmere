import NetInfo, { NetInfoState } from '@react-native-community/netinfo';

type ConnectionType = keyof typeof connectedMap;

const connectedMap = {
  none: "Disconnected",
  unknown: "Disconnected",
  cellular: "Connected",
  wifi: "Connected",
  bluetooth: "Connected",
  ethernet: "Connected",
  wimax: "Connected",
  vpn: "Connected",
  other: "Connected",
} as const;

export const checkConnectionStatus = (connection: NetInfoState): string => {
  const type = connection.type as ConnectionType;
  return connectedMap[type] || connectedMap.none;
};

export const subscribeToNetworkChanges = (callback: (status: string) => void) => {
  return NetInfo.addEventListener(state => {
    callback(checkConnectionStatus(state));
  });
};

export const getCurrentNetworkStatus = async (): Promise<string> => {
  const state = await NetInfo.fetch();
  return checkConnectionStatus(state);
};