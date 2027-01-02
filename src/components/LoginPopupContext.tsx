import React, { useMemo, useState } from 'react';
import { useLogoutListener } from '../hooks/useLogoutListener';
import { LoginPopupContext } from '../contexts/LoginPopupContext';

export const LoginPopupProvider: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => {
    const [showLoginPopup, setShowLoginPopup] = useState<boolean>(
        JSON.parse(localStorage.getItem('showLoginPopup') ?? 'false')
    );

    // Function to set the state and store in localStorage
    const setShowLoginPopupAndStore = (popup: boolean) => {
        setShowLoginPopup(popup);
        localStorage.setItem('showLoginPopup', JSON.stringify(popup));
    };

    useLogoutListener(() =>
        setShowLoginPopupAndStore(
            JSON.parse(localStorage.getItem('showLoginPopup') ?? 'true')
        )
    );

    const contextValue = useMemo(
        () => ({
            showLoginPopup,
            setShowLoginPopup,
            setShowLoginPopupAndStore,
        }),
        [showLoginPopup]
    );

    return (
        <LoginPopupContext.Provider value={contextValue}>
            {children}
        </LoginPopupContext.Provider>
    );
};
