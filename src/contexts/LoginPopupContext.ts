import React, { Dispatch, SetStateAction } from 'react';

// Correctly define the context type
export const LoginPopupContext = React.createContext<{
    showLoginPopup: boolean;
    setShowLoginPopup: Dispatch<SetStateAction<boolean>>;
    setShowLoginPopupAndStore: (popup: boolean) => void;
}>({
    showLoginPopup: false,
    setShowLoginPopup: () => {
        // No-op placeholder function
    },
    setShowLoginPopupAndStore: () => {
        // No-op placeholder function
    },
});
