import { io } from 'socket.io-client';

const base = (import.meta.env.VITE_SOCKET_URL || import.meta.env.VITE_REACT_APP_SOCKET_URL || process.env.REACT_APP_SOCKET_URL || '');
let baseSocket;
let telemetryNs;

export const connect = () => {
  if (!baseSocket) baseSocket = io(base || '/', { transports: ['websocket'] });
  return baseSocket;
};

export const disconnect = () => {
  if (telemetryNs) telemetryNs.disconnect();
  telemetryNs = null;
  if (baseSocket) baseSocket.disconnect();
  baseSocket = null;
};

export const onTelemetry = (fn) => {
  if (!telemetryNs) telemetryNs = io((base || '/') + '/telemetry', { transports: ['websocket'] });
  telemetryNs.on('telemetry', fn);
  return () => telemetryNs && telemetryNs.off('telemetry', fn);
};

export const onPositionUpdate = (fn) => {
  connect();
  baseSocket.on('position:update', fn);
  return () => baseSocket && baseSocket.off('position:update', fn);
};

export default { connect, disconnect, onTelemetry, onPositionUpdate };