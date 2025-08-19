import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { authService } from '../services/authService';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, db } from '../firebaseConfig';
import { doc, getDoc } from 'firebase/firestore';

// Agora o user tem o campo opcional isAdmin
export interface SimpleUser {
  uid: string;
  email: string | null;
  isAdmin?: boolean;
}

interface AuthContextType {
  currentUser: SimpleUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<SimpleUser | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        let isAdmin = false;

        try {
          // Busca documento do usuário no Firestore
          const userDoc = await getDoc(doc(db, "users", user.uid));
          if (userDoc.exists()) {
            isAdmin = userDoc.data().isAdmin === true;
          }
        } catch (error) {
          console.error("Erro ao buscar dados do usuário no Firestore:", error);
        }

        setCurrentUser({
          uid: user.uid,
          email: user.email,
          isAdmin,
        });
      } else {
        setCurrentUser(null);
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    const user = await authService.login(email, password);
    // onAuthStateChanged já vai atualizar o estado
    return !!user;
  };

  const logout = async () => {
    await authService.logout();
    // onAuthStateChanged vai limpar o estado
  };

  const isAuthenticated = !!currentUser;

  return (
    <AuthContext.Provider value={{ currentUser, isAuthenticated, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};
