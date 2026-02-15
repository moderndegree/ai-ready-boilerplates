/**
 * Shared TypeScript type definitions for the monorepo.
 * These types are used across multiple packages and apps.
 */

// Routing types (microfrontend architecture)
export type {
	RouteManifest,
	RouteEntry,
	RouteMeta,
	NavigationItem,
} from './routing';

/**
 * Brand configuration interface for theming
 */
export interface BrandConfig {
	name: string;
	colors: {
		primary: string;
		secondary: string;
		accent: string;
		background: string;
		foreground: string;
	};
	fonts: {
		sans: string;
		mono: string;
	};
	logo?: string;
}

/**
 * Environment variable types
 * Extend this interface in vite-env.d.ts
 */
export interface BaseEnvVars {
	VITE_API_URL?: string;
	VITE_APP_TITLE?: string;
}

/**
 * Remote app manifest (for microfrontend architecture)
 * Used to describe federated modules and their routes
 * 
 * @deprecated Use RouteManifest from './routing' instead
 */
export interface RemoteAppManifest {
	name: string;
	url: string;
	// routes field removed - use RouteManifest instead
}

/**
 * User authentication state
 */
export interface User {
	id: string;
	email: string;
	name: string;
	role: "admin" | "user" | "guest";
}

/**
 * API response wrapper
 */
export interface ApiResponse<T> {
	data: T;
	error?: string;
	status: number;
}

/**
 * Pagination info
 */
export interface PaginationInfo {
	page: number;
	pageSize: number;
	total: number;
	totalPages: number;
}

/**
 * Paginated response
 */
export interface PaginatedResponse<T> {
	items: T[];
	pagination: PaginationInfo;
}
