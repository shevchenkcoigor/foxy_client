import React from 'react';

interface CurrencyContextProps {
    currency: string;
    setCurrency: (currency: string) => void;
}

export const CurrencyContext = React.createContext<
    CurrencyContextProps | undefined
>(undefined);
