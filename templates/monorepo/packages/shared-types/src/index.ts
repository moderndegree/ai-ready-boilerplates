/**
 * Shared TypeScript type definitions for the monorepo.
 * These types are used across multiple packages and apps.
 */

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
 */
export interface RemoteAppManifest {
	name: string;
	url: string;
	routes: RouteEntry[];
}

/**
 * Route entry definition
 */
export interface RouteEntry {
	path: string;
	component: string;
	meta?: RouteMeta;
}

/**
 * Route metadata
 */
export interface RouteMeta {
	title?: string;
	requiresAuth?: boolean;
	icon?: string;
	order?: number;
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
