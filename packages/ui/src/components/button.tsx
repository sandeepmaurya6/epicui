import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn, cva, type VariantProps } from '@epicui/utils';

/**
 * Button variants using class-variance-authority.
 * Defines all visual variations and sizes for the Button component.
 */
const buttonVariants = cva(
    [
        'inline-flex items-center justify-center gap-2 whitespace-nowrap',
        'rounded-md text-sm font-medium',
        'transition-all duration-200 ease-in-out',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
        'disabled:pointer-events-none disabled:opacity-50',
        '[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
    ],
    {
        variants: {
            variant: {
                default:
                    'bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] shadow-sm hover:bg-[hsl(var(--primary))]/90 focus-visible:ring-[hsl(var(--ring))]',
                destructive:
                    'bg-[hsl(var(--destructive))] text-[hsl(var(--destructive-foreground))] shadow-sm hover:bg-[hsl(var(--destructive))]/90 focus-visible:ring-[hsl(var(--destructive))]',
                outline:
                    'border border-[hsl(var(--border))] bg-transparent text-[hsl(var(--foreground))] shadow-sm hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--accent-foreground))] focus-visible:ring-[hsl(var(--ring))]',
                secondary:
                    'bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))] shadow-sm hover:bg-[hsl(var(--secondary))]/80 focus-visible:ring-[hsl(var(--ring))]',
                ghost:
                    'text-[hsl(var(--foreground))] hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--accent-foreground))]',
                link: 'text-[hsl(var(--primary))] underline-offset-4 hover:underline',
            },
            size: {
                sm: 'h-8 px-3 text-xs rounded-md',
                default: 'h-10 px-4 py-2',
                lg: 'h-12 px-6 text-base rounded-lg',
                icon: 'h-10 w-10',
            },
        },
        defaultVariants: {
            variant: 'default',
            size: 'default',
        },
    },
);

/**
 * Button component props.
 * Extends native button attributes with variant props and asChild support.
 */
export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
    /**
     * When true, the button will render its child as the root element,
     * merging all props and behavior onto the child.
     * Uses Radix UI Slot for polymorphic rendering.
     */
    asChild?: boolean;
}

/**
 * Button component — the foundational interactive element.
 *
 * Supports multiple visual variants (default, destructive, outline, secondary,
 * ghost, link) and sizes (sm, default, lg, icon).
 *
 * Use `asChild` to render as a different element (e.g., an anchor tag)
 * while preserving all button styling and behavior.
 *
 * @example
 * <Button variant="default" size="lg">Click me</Button>
 * <Button variant="outline" asChild>
 *   <a href="/docs">Documentation</a>
 * </Button>
 */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, asChild = false, ...props }, ref) => {
        const Comp = asChild ? Slot : 'button';
        return (
            <Comp
                className={cn(buttonVariants({ variant, size, className }))}
                ref={ref}
                {...props}
            />
        );
    },
);

Button.displayName = 'Button';

export { Button, buttonVariants };
