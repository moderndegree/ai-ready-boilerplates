/**
 * Routing Types for Microfrontend Architecture
 * 
 * These types define the contract for route registration between
 * remote applications and the host shell.
 */

/**
 * Route metadata for navigation and UI
 */
export interface RouteMeta {
  /**
   * Display title for the route (used in navigation menus, breadcrumbs, etc.)
   */
  title: string;
  
  /**
   * Icon identifier (e.g., lucide-react icon name)
   */
  icon?: string;
  
  /**
   * Description for tooltips or documentation
   */
  description?: string;
  
  /**
   * Required roles to access this route
   * If empty or undefined, route is public
   */
  requiredRoles?: string[];
  
  /**
   * Hide from navigation menus
   */
  hidden?: boolean;
  
  /**
   * Badge to display in navigation (e.g., "New", "Beta", "3" for notification count)
   */
  badge?: string;
  
  /**
   * Order in navigation menu (lower numbers appear first)
   */
  order?: number;
}

/**
 * Single route entry in a route manifest
 */
export interface RouteEntry {
  /**
   * Route path (e.g., "/dashboard", "/users/:id")
   */
  path: string;
  
  /**
   * Index route (renders when parent path matches exactly)
   */
  index?: boolean;
  
  /**
   * Component path to load from the remote
   * e.g., "./features/Dashboard" → remote will expose this via MF
   */
  componentPath?: string;
  
  /**
   * Route metadata
   */
  meta?: RouteMeta;
  
  /**
   * Child routes (nested routing)
   */
  children?: RouteEntry[];
  
  /**
   * Error boundary component path
   */
  errorElement?: string;
  
  /**
   * Loading fallback component path
   */
  loader?: string;
}

/**
 * Route manifest exported by a remote application
 * 
 * The host shell discovers this manifest and integrates the remote's routes
 * into the main application router.
 */
export interface RouteManifest {
  /**
   * Remote application identifier (matches MF config name)
   */
  remoteId: string;
  
  /**
   * Base path prefix for all routes in this remote
   * e.g., "/dashboard" → all routes will be under /dashboard/*
   */
  basePath: string;
  
  /**
   * Routes provided by this remote
   */
  routes: RouteEntry[];
  
  /**
   * Remote version (for debugging and compatibility checks)
   */
  version?: string;
}

/**
 * Navigation item (derived from RouteEntry for rendering menus)
 */
export interface NavigationItem {
  path: string;
  title: string;
  icon?: string;
  badge?: string;
  children?: NavigationItem[];
  requiredRoles?: string[];
  hidden?: boolean;
  order?: number;
}
