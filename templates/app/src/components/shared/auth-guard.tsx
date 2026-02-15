import { type ReactNode, createContext, useContext, useState } from 'react';
import { Navigate, useLocation } from 'react-router';

/**
 * Simple auth context for the template.
 *
 * In a real app, replace with your actual auth provider
 * (e.g., Auth0, Clerk, Supabase Auth, Firebase Auth).
 */
interface AuthContextValue {
  isAuthenticated: boolean;
  user: { name: string; email: string } | null;
  login: (email: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

interface AuthProviderProps {
  children: ReactNode;
}

/**
 * Auth provider that wraps the app and provides auth state.
 *
 * @example
 * ```tsx
 * // In main.tsx or layout.tsx:
 * <AuthProvider>
 *   <App />
 * </AuthProvider>
 * ```
 */
function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  function login(email: string) {
    // Replace with real auth logic
    setUser({ name: email.split('@')[0] ?? 'User', email });
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: user !== null,
        user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

interface AuthGuardProps {
  children: ReactNode;
  /** Path to redirect to when not authenticated. Defaults to "/login". */
  redirectTo?: string;
  /** Optional fallback UI shown while checking auth status. */
  fallback?: ReactNode;
}

/**
 * Protected route guard that redirects unauthenticated users.
 *
 * Wrap any route or component tree that should only be accessible
 * to authenticated users.
 *
 * @example
 * ```tsx
 * // In your routes:
 * <Route
 *   path="/dashboard"
 *   element={
 *     <AuthGuard>
 *       <DashboardPage />
 *     </AuthGuard>
 *   }
 * />
 *
 * // With custom redirect:
 * <AuthGuard redirectTo="/signin">
 *   <ProtectedContent />
 * </AuthGuard>
 * ```
 */
function AuthGuard({ children, redirectTo = '/login', fallback }: AuthGuardProps) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    if (fallback) {
      return <>{fallback}</>;
    }

    // Redirect to login, preserving the intended destination
    return <Navigate to={redirectTo} state={{ from: location.pathname }} replace />;
  }

  return <>{children}</>;
}

export { AuthGuard, AuthProvider, useAuth };
