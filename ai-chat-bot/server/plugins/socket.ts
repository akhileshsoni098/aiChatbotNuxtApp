import { Server } from "socket.io";
import { eventBus } from "../utils/eventBus";

export default defineNitroPlugin((nitroApp) => {
  // @ts-ignore - Nitro doesn't have built-in types for raw server access yet
  const io = new Server(nitroApp.h3App.node, {
    cors: {
      origin: "*", // Production mein specific domains dein
    },
  });

  io.on("connection", (socket) => {
    console.log(`🔌 Socket Connected: ${socket.id}`);

    // Join Private Room (Conversation based)
    socket.on("join_conversation", (conversationId: string) => {
      socket.join(conversationId);
      console.log(`👤 User joined room: ${conversationId}`);
    });

    // Handle Incoming Message
    socket.on("chat:send_message", (payload) => {
      // 1. Emit to Event Bus for processing
      eventBus.emit("message:received", { ...payload, socketId: socket.id });
    });

    socket.on("disconnect", () => {
      console.log("❌ Socket Disconnected");
    });
  });

  // Global access ke liye io instance ko store karna
  // @ts-ignore
  global.io = io;
});