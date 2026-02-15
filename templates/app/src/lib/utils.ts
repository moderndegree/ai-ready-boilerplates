import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merge Tailwind CSS classes with proper specificity handling.
 * Combines clsx for conditional classes and tailwind-merge to handle conflicts.
 *
 * @example
 * cn('px-2 py-1', isActive && 'bg-blue-500', className)
 */
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export { cn };
