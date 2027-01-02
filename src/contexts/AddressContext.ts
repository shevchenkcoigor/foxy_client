import React, { Dispatch, SetStateAction } from 'react';
import { AddressType, CountryType } from '../types';

export const AddressContext = React.createContext<{
    address: AddressType | null;
    setAddress: Dispatch<SetStateAction<AddressType | null>>;
    setAddressAndStore: (value: AddressType | null) => void;
    updateAddressField: <K extends keyof AddressType>(
        fieldName: K,
        newValue: AddressType[K] extends CountryType
            ? CountryType | null
            : AddressType[K] extends number
              ? AddressType[K] | undefined
              : AddressType[K]
    ) => void;
}>({
    address: null,
    setAddress: () => {
        // No-op placeholder function
    },
    setAddressAndStore: () => {
        // No-op placeholder function
    },
    updateAddressField: () => {
        // No-op placeholder function
    },
});
