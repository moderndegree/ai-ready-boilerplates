/**
 * @repo/shell-context
 *
 * Shell context package for microfrontend architecture.
 * Provides host shell services to remote applications via React Context.
 */

// Context and Provider
export { ShellContext, ShellProvider } from "./ShellContext";
export type { ShellProviderProps } from "./ShellContext";

// Hook
export { useShell } from "./useShell";

// Types
export type {
	ShellServices,
	AuthService,
	ThemeService,
	NavigationService,
	NotificationService,
	User,
	Theme,
	NotificationSeverity,
	NotificationOptions,
} from "./types";

// Event Bus
export { eventBus } from "./event-bus";
export type { EventBus, EventMap } from "./event-bus";
