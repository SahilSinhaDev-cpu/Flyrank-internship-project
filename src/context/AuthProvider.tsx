import { useEffect, useState, type ReactNode } from 'react';
import type { User } from 'firebase/auth';
import { logoutUser, subscribeToAuthChanges } from '../services/authService';
import { AuthContext } from './AuthContext';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribeToAuthChanges((nextUser) => {
      setUser(nextUser);
      setAuthLoading(false);
    });
    return unsubscribe;
  }, []);

  return (
    <AuthContext.Provider value={{ user, authLoading, logout: logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
}
