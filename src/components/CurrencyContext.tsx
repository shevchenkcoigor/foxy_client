import React, { useEffect, useMemo, useState } from 'react';
import { CurrencyContext } from '../contexts/CurrencyContext';

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => {
    const [currency, setCurrency] = useState<string>('EUR');

    const value = useMemo(
        () => ({
            currency,
            setCurrency,
        }),
        [currency]
    );

    useEffect(() => {
        localStorage.setItem('currency', currency);
    }, [currency]);

    return (
        <CurrencyContext.Provider value={value}>
            {children}
        </CurrencyContext.Provider>
    );
};
