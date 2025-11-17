import { io } from 'socket.io-client';

const url = (import.meta.env.VITE_SOCKET_URL || import.meta.env.VITE_REACT_APP_SOCKET_URL || process.env.REACT_APP_SOCKET_URL || '');
let socket;

export const connect = () => {
  if (!socket) socket = io(url || '/', { transports: ['websocket'] });
  return socket;
};

export const disconnect = () => {
  if (socket) socket.disconnect();
  socket = null;
};

export const onTelemetry = (fn) => {
  connect();
  const ns = io((url || '/') + '/telemetry');
  ns.on('telemetry', fn);
  return () => ns.off('telemetry', fn);
};

export const onPositionUpdate = (fn) => {
  connect();
  socket.on('position:update', fn);
  return () => socket.off('position:update', fn);
};

export default { connect, disconnect, onTelemetry, onPositionUpdate };