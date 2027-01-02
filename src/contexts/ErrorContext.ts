import { createContext } from 'react';

interface ErrorContextType {
    errorMessage: string;
    setErrorMessage: (message: string) => void;
}

export const ErrorContext = createContext<ErrorContextType | undefined>(
    undefined
);
