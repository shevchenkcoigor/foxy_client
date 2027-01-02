import { createContext } from 'react';

interface AuthContextType {
    auth: string | null;
    setAuth: (auth: string | null) => void;
    logout: () => void;
    setAuthAndStore: (auth: string | null) => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(
    undefined
);
