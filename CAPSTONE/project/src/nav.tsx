import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { Route, EnvironmentName } from './types';
import type { ToastData, ToastType } from './components/ui';

interface NavContextValue {
  route: Route;
  navigate: (route: Route) => void;
  environment: EnvironmentName;
  setEnvironment: (env: EnvironmentName) => void;
  toasts: ToastData[];
  toast: (type: ToastType, message: string) => void;
  dismissToast: (id: string) => void;
}

const NavContext = createContext<NavContextValue | null>(null);

export function NavProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<Route>({ name: 'login' });
  const [environment, setEnvironment] = useState<EnvironmentName>('Production');
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const navigate = useCallback((r: Route) => setRoute(r), []);

  const toast = useCallback((type: ToastType, message: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, type, message }]);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <NavContext.Provider value={{ route, navigate, environment, setEnvironment, toasts, toast, dismissToast }}>
      {children}
    </NavContext.Provider>
  );
}

export function useNav() {
  const ctx = useContext(NavContext);
  if (!ctx) throw new Error('useNav must be used within NavProvider');
  return ctx;
}
