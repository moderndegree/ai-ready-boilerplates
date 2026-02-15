/**
 * useShell Hook
 *
 * Use shell services in remote microfrontend applications.
 * Throws an error if used outside ShellProvider.
 */

import { useContext } from "react";
import { ShellContext } from "./ShellContext";
import type { ShellServices } from "./types";

/**
 * Hook to access shell services
 *
 * @throws Error if used outside ShellProvider
 *
 * @example
 * ```tsx
 * import { useShell } from '@repo/shell-context';
 *
 * function MyRemoteComponent() {
 *   const { auth, theme, navigation, notification } = useShell();
 *
 *   const handleLogout = () => {
 *     auth.logout();
 *     notification.success('Logged out successfully');
 *   };
 *
 *   return (
 *     <div>
 *       <p>Current user: {auth.user?.name ?? 'Guest'}</p>
 *       <button onClick={handleLogout}>Logout</button>
 *     </div>
 *   );
 * }
 * ```
 */
export function useShell(): ShellServices {
	const context = useContext(ShellContext);

	if (context === null) {
		throw new Error(
			"useShell must be used within ShellProvider. " +
				"Make sure the host application wraps its content with ShellProvider, " +
				"and remotes are loaded within that provider.",
		);
	}

	return context;
}
