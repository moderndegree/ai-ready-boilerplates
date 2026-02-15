import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility function to merge Tailwind CSS classes
 * Combines clsx for conditional classes and tailwind-merge for deduplication
 *
 * @param inputs - Class values (strings, objects, arrays)
 * @returns Merged class string
 *
 * @example
 * cn('px-4 py-2', isActive && 'bg-blue-500', className)
 * cn({ 'text-red-500': hasError, 'text-green-500': !hasError })
 */
export function cn(...inputs: ClassValue[]): string {
	return twMerge(clsx(inputs));
}
