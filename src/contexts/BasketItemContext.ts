import React from 'react';
import { BasketItemType, ItemType } from '../types';

interface BasketItemContextProps {
    basketItems: BasketItemType[];
    setBasketItems: (items: BasketItemType[]) => void;
    setBasketItemsAndStore: (items: BasketItemType[]) => void;
    setBasketItemAndStore: (item: BasketItemType) => void;
    addToBasket: (item: ItemType) => void;
    removeFromBasket: (item: ItemType) => void;
    isInBasket: (item: ItemType) => boolean;
}

export const BasketItemContext = React.createContext<
    BasketItemContextProps | undefined
>(undefined);
