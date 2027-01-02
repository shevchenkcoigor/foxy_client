import React, { useMemo, useState } from 'react';
import { ErrorContext } from '../contexts/ErrorContext';

export const ErrorProvider: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => {
    const [errorMessage, setErrorMessage] = useState('');

    const contextValue = useMemo(
        () => ({
            errorMessage,
            setErrorMessage,
        }),
        [errorMessage]
    );

    return (
        <ErrorContext.Provider value={contextValue}>
            {children}
        </ErrorContext.Provider>
    );
};
