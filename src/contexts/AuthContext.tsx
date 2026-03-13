import { createContext, useContext, useState, ReactNode } from "react";

interface User {
  roomNumber: string;
  guestName: string;
}

interface AuthContextType {
  user: User | null;
  login: (roomNumber: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};

// Demo credentials — in production this would be a backend call
const DEMO_ROOMS: Record<string, { password: string; guestName: string }> = {
  "43": { password: "boucan2026", guestName: "Marie Dupont" },
  "42": { password: "boucan2026", guestName: "Jean Martin" },
  "23": { password: "boucan2026", guestName: "Sophie Laurent" },
  "18": { password: "boucan2026", guestName: "Lucas Bernard" },
  "31": { password: "boucan2026", guestName: "Emma Petit" },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (roomNumber: string, password: string): boolean => {
    const room = DEMO_ROOMS[roomNumber];
    if (room && room.password === password) {
      setUser({ roomNumber, guestName: room.guestName });
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
