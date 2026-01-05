import { io, Socket } from 'socket.io-client';

const SOCKET_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

let socket: Socket | null = null;

// Connect to auction room
export const connect = (auctionId: number, userId: number, role: string): Socket => {
  if (socket?.connected) {
    return socket;
  }

  socket = io(SOCKET_URL, {
    transports: ['websocket', 'polling'],
    reconnection: true,
    reconnectionAttempts: 5,
    reconnectionDelay: 1000
  });

  socket.on('connect', () => {
    console.log('Socket connected:', socket?.id);
    
    // Join auction room
    socket?.emit('JOIN_AUCTION', {
      auction_id: auctionId,
      user_id: userId,
      role: role
    });
  });

  socket.on('connect_error', (error) => {
    console.error('Socket connection error:', error);
  });

  socket.on('disconnect', (reason) => {
    console.log('Socket disconnected:', reason);
  });

  return socket;
};

// Disconnect from auction
export const disconnect = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

// Listen to an event
export const on = (event: string, callback: (data: any) => void) => {
  if (socket) {
    socket.on(event, callback);
  }
};

// Remove event listener
export const off = (event: string, callback?: (data: any) => void) => {
  if (socket) {
    if (callback) {
      socket.off(event, callback);
    } else {
      socket.off(event);
    }
  }
};

// Emit an event
export const emit = (event: string, data: any) => {
  if (socket) {
    socket.emit(event, data);
  }
};

// Get socket instance
export const getSocket = (): Socket | null => {
  return socket;
};

export default {
  connect,
  disconnect,
  on,
  off,
  emit,
  getSocket
};
