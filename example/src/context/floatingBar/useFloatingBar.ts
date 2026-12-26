import { useContext } from 'react';

import type { FloatingBarContextState } from './floatingBarContext';
import { FloatingBarContext } from './floatingBarContext';

export const useFloatingBar = (): FloatingBarContextState => useContext(FloatingBarContext);
