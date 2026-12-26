import { createContext } from 'react';

export type FloatingBarContextState = {
    isFloatingBar: boolean;
    setIsFloatingBar: (isFloating: boolean) => void;
};

export const FloatingBarContext = createContext<FloatingBarContextState>({
    isFloatingBar: false,
    setIsFloatingBar: () => {},
});
