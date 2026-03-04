import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { UserContextType } from "../../types/userContextType";
import type { User } from "../../types/user";
import api from "../../services/api_auth_service";

const UserContext = createContext<UserContextType | undefined>(
  undefined
);

export function UserDataProvider({ children }: { children: ReactNode }) {
  console.log("render")
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  const refreshUser = async () => {
    setLoading(true);
    try {
      {/* 
          const res = await api.get("/userDetails");
          setUser(res.data);
      */}
      const data:User={
        id:1,
        username: "andor",
        email: "atech@gmail.com",
        role: "mentee",
        accountstatus: 'notactivated',
        activationStatus: 'notrequesed',
        RegistrationStatus: false
      }
      setUser(data)
    } catch {
      // Backend says session invalid
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } finally {
      setUser(null);
    }
  };

  // Runs ONCE on app load
  /*useEffect(() => {
    refreshUser();
  }, []);*/

  return (
    <UserContext.Provider
      value={{ user, loading, refreshUser, logout }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error(
      "useAuth must be used within UserDataProvider"
    );
  }
  return context;
}
