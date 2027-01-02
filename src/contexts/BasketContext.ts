import React, { Dispatch, SetStateAction } from 'react';
import { BasketType } from '../types';

export const BasketContext = React.createContext<{
    basket: BasketType | null;
    setBasket: Dispatch<SetStateAction<BasketType | null>>;
    setBasketAndStore: (value: BasketType | null) => void;
}>({
    basket: null,
    setBasket: () => {},
    setBasketAndStore: () => {},
});
