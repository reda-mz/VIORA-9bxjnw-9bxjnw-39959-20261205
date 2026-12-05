import { useContext } from 'react';
import { SecurityContext } from '@/contexts/SecurityContext';
export function useAppSecurity(){const c=useContext(SecurityContext);if(!c)throw new Error('SecurityProvider required');return c;}
