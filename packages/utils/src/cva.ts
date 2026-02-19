/**
 * Re-export class-variance-authority for variant-based component styling.
 * CVA provides type-safe variant definitions for components.
 *
 * @example
 * const buttonVariants = cva('inline-flex items-center', {
 *   variants: {
 *     variant: { default: 'bg-primary', secondary: 'bg-secondary' },
 *     size: { sm: 'h-8 px-3', md: 'h-10 px-4', lg: 'h-12 px-6' },
 *   },
 *   defaultVariants: { variant: 'default', size: 'md' },
 * });
 */
export { cva, type VariantProps } from 'class-variance-authority';
