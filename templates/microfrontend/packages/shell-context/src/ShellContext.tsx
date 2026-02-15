/**
 * Shell Context
 *
 * Provides host shell services to remote microfrontend applications
 * via React Context API.
 */

import { type ReactNode, createContext } from "react";
import { eventBus } from "./event-bus";
import type { ShellServices } from "./types";

/**
 * Shell context value (null if not in shell provider)
 */
export const ShellContext = createContext<ShellServices | null>(null);

/**
 * Shell Provider Props
 */
export interface ShellProviderProps {
	/**
	 * Shell services to provide
	 */
	services: ShellServices;

	/**
	 * Child components
	 */
	children: ReactNode;
}

/**
 * Shell Provider Component
 *
 * Wraps the host application and provides shell services to all
 * remote microfrontends.
 *
 * @example
 * ```tsx
 * import { ShellProvider } from '@repo/shell-context';
 *
 * function App() {
 *   const shellServices = {
 *     auth: useAuthService(),
 *     theme: useThemeService(),
 *     navigation: useNavigationService(),
 *     notification: useNotificationService(),
 *   };
 *
 *   return (
 *     <ShellProvider services={shellServices}>
 *       <RouterProvider router={router} />
 *     </ShellProvider>
 *   );
 * }
 * ```
 */
export function ShellProvider({ services, children }: ShellProviderProps) {
	return (
		<ShellContext.Provider value={services}>{children}</ShellContext.Provider>
	);
}

// Re-export event bus for convenience
export { eventBus };
