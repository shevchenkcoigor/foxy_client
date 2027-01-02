import React, { useMemo, useState } from 'react';
import { OrderType } from '../types';
import { useLogoutListener } from '../hooks/useLogoutListener';
import { OrderContext } from '../contexts/OrderContext';

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => {
    const [order, setOrder] = useState<OrderType | null>(null);

    useLogoutListener(() => setOrder(null));
    const contextValue = useMemo(
        () => ({
            order,
            setOrder,
        }),
        [order]
    );

    return (
        <OrderContext.Provider value={contextValue}>
            {children}
        </OrderContext.Provider>
    );
};
