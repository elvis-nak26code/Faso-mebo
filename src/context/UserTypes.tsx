export interface User {
    id: string;
    nom: string;
    email: string;
    telephone: string;
    role: string;
  }
  
  export interface UserContextType {
    user: User | null;
    loading: boolean;
    fetchUser: () => Promise<void>;
  }
  