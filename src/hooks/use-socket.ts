import { useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";

import { useAuthStore } from "@/store/auth-store";


export const useSocket = () => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const token = useAuthStore.getState().token;

  useEffect(() => {
    const newSocket = io(`${import.meta.env.VITE_SOCKET_URL || "https://api-bizzon.calypso.uz"}?token=${token}`);

    newSocket.on("connect", () => {
    });

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, []);

  return socket;
};
