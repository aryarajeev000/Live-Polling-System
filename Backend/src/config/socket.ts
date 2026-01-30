import { Server } from "socket.io";
import http from "http";
import registerPollSocket from "../sockets/poll.socket.js";

let io: Server;

const initSocket = (server: http.Server) => {
  io = new Server(server, {
    cors: { origin: "*" }
  });

  console.log("Socket initialized");

  io.on("connection", (socket) => {
    console.log("Socket connected:", socket.id);

    registerPollSocket(io, socket);

    socket.on("disconnect", () => {
      console.log("Socket disconnected:", socket.id);
    });
  });

  return io;
};

// ✅ allow controllers to emit events
export const getIO = () => {
  if (!io) {
    throw new Error("Socket.io not initialized");
  }
  return io;
};

export default initSocket;
