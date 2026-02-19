import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Combines multiple class values and intelligently merges Tailwind CSS classes.
 * Uses clsx for conditional class joining and tailwind-merge for conflict resolution.
 *
 * @example
 * cn('px-4 py-2', isActive && 'bg-primary', className)
 * cn('text-sm text-gray-500', 'text-lg') // => 'text-lg text-gray-500'
 */
export function cn(...inputs: ClassValue[]): string {
    return twMerge(clsx(inputs));
}
