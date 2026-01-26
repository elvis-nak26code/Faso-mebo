import { createContext, useState, useEffect } from "react";
import type { UserContextType, User } from "./UserTypes";
import type { ReactNode } from "react";
const API_URL = import.meta.env.VITE_API_URL;

const UserContext = createContext<UserContextType | undefined>(undefined);

interface UserProviderProps {
  children: ReactNode;
}

export const UserProvider = ({ children }: UserProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchUser = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("Token manquant");
      // alert(token)

      const res = await fetch(`${API_URL }/api/edit/get/me`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) throw new Error("Erreur fetch user");
      const data = await res.json();
      setUser(data.user ?? null);
      // alert("donnee recuperer avc succet")
      // alert(JSON.stringify(data.user))
    } catch (err) {
      console.error(err);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchUser(); // fetch au montage seulement
  }, []);
  
  // useEffect(() => {
  //   if (user) {
  //     alert("Données récupérées avec succès");
  //     alert(JSON.stringify(user));
  //   }
  // }, [user]);

  return (
    <UserContext.Provider value={{ user, loading, fetchUser }}>
      {children}
    </UserContext.Provider>
  );
};

export { UserContext }; // juste pour que le hook l'importe
