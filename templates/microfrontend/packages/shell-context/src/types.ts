/**
 * Shell Services Interface
 *
 * This interface defines the services provided by the host shell application
 * to remote microfrontend applications. Remotes can access these services
 * via the useShell() hook.
 */

/**
 * User information
 */
export interface User {
	id: string;
	name: string;
	email: string;
	avatar?: string;
	roles: string[];
}

/**
 * Authentication service
 */
export interface AuthService {
	/**
	 * Current authenticated user (null if not authenticated)
	 */
	user: User | null;

	/**
	 * Check if user is authenticated
	 */
	isAuthenticated: boolean;

	/**
	 * Check if user has a specific role
	 */
	hasRole: (role: string) => boolean;

	/**
	 * Check if user has any of the specified roles
	 */
	hasAnyRole: (roles: string[]) => boolean;

	/**
	 * Log out the current user
	 */
	logout: () => void;
}

/**
 * Theme configuration
 */
export interface Theme {
	mode: "light" | "dark";
	primaryColor: string;
	accentColor: string;
}

/**
 * Theme service
 */
export interface ThemeService {
	/**
	 * Current theme
	 */
	theme: Theme;

	/**
	 * Set theme mode
	 */
	setMode: (mode: "light" | "dark") => void;

	/**
	 * Toggle between light and dark mode
	 */
	toggleMode: () => void;

	/**
	 * Set primary color
	 */
	setPrimaryColor: (color: string) => void;

	/**
	 * Set accent color
	 */
	setAccentColor: (color: string) => void;
}

/**
 * Navigation service
 */
export interface NavigationService {
	/**
	 * Navigate to a route
	 */
	navigate: (path: string) => void;

	/**
	 * Go back in history
	 */
	goBack: () => void;

	/**
	 * Go forward in history
	 */
	goForward: () => void;

	/**
	 * Get current pathname
	 */
	currentPath: string;
}

/**
 * Notification severity levels
 */
export type NotificationSeverity = "info" | "success" | "warning" | "error";

/**
 * Notification options
 */
export interface NotificationOptions {
	severity?: NotificationSeverity;
	duration?: number; // milliseconds, 0 = persistent
	action?: {
		label: string;
		onClick: () => void;
	};
}

/**
 * Notification service
 */
export interface NotificationService {
	/**
	 * Show a notification
	 */
	show: (message: string, options?: NotificationOptions) => void;

	/**
	 * Show an info notification
	 */
	info: (message: string) => void;

	/**
	 * Show a success notification
	 */
	success: (message: string) => void;

	/**
	 * Show a warning notification
	 */
	warning: (message: string) => void;

	/**
	 * Show an error notification
	 */
	error: (message: string) => void;
}

/**
 * Shell services provided to remote applications
 */
export interface ShellServices {
	auth: AuthService;
	theme: ThemeService;
	navigation: NavigationService;
	notification: NotificationService;
}
