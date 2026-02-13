import { create } from "zustand";
import { persist } from "zustand/middleware";

import { AuthResponse } from "@/types";

interface UserMeState {
  userMe: AuthResponse['user'] | null;
  setUserMe: (userMe: AuthResponse['user']) => void;
  removeUserMe: () => void;
}

export const useUserMeStore = create<UserMeState>()(
  persist(
    (set) => ({
      userMe: null,
      setUserMe: (userMe) => set({ userMe }),
      removeUserMe: () => set({ userMe: null }),
    }),
    { name: "Me-storage-animal" } // Key for localStorage
  )
);
