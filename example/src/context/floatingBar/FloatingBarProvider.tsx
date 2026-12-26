import type { ReactNode } from 'react';
import { useMemo, useState } from 'react';

import { FloatingBarContext } from './floatingBarContext';

export type FloatingBarProviderProps = {
    children: ReactNode;
};

const FloatingBarProvider = ({ children }: FloatingBarProviderProps): React.JSX.Element => {
    const [isFloatingBar, setIsFloatingBar] = useState(false);

    const value = useMemo(() => ({ isFloatingBar, setIsFloatingBar }), [isFloatingBar]);

    return <FloatingBarContext.Provider value={value}>{children}</FloatingBarContext.Provider>;
};

export default FloatingBarProvider;
