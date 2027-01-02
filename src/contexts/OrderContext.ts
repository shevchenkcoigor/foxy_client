import React from 'react';
import { OrderType } from '../types';

export const OrderContext = React.createContext<{
    order: OrderType | null;
    setOrder: (value: OrderType | null) => void;
}>({
    order: null,
    setOrder: () => {},
});
