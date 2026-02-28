import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn, cva, type VariantProps } from '@epicui/utils';

/**
 * Button variants using class-variance-authority.
 * Uses Tailwind v4 semantic color utilities mapped from design tokens.
 */
const buttonVariants = cva(
    [
        'inline-flex items-center justify-center gap-2 whitespace-nowrap',
        'text-sm font-medium',
        'transition-all duration-200 ease-in-out',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
        'disabled:pointer-events-none disabled:opacity-50',
        '[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
    ],
    {
        variants: {
            variant: {
                default:
                    'bg-primary text-primary-foreground shadow-sm hover:bg-primary/90',
                destructive:
                    'bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90',
                outline:
                    'border border-border bg-transparent text-foreground shadow-sm hover:bg-accent hover:text-accent-foreground',
                secondary:
                    'bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80',
                ghost:
                    'text-foreground hover:bg-accent hover:text-accent-foreground',
                link: 'text-primary underline-offset-4 hover:underline',
            },
            size: {
                xs: 'h-7 px-2 text-xs',
                sm: 'h-8 px-3 text-xs',
                default: 'h-10 px-4 py-2',
                lg: 'h-12 px-6 text-base',
                icon: 'h-10 w-10',
            },
            shape: {
                /** No border radius — square corners. */
                sharp: 'rounded-none',
                /** Subtle rounding — the standard default. */
                slight: 'rounded-md',
                /** Fully pill-shaped. */
                rounded: 'rounded-full',
            },
        },
        defaultVariants: {
            variant: 'default',
            size: 'default',
            shape: 'slight',
        },
    },
);

/**
 * Button component props.
 */
export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
    /** Render as child element using Radix Slot for polymorphic composition. */
    asChild?: boolean;
}

/**
 * Button component — the foundational interactive element.
 *
 * @example
 * <Button variant="default" size="lg" shape="rounded">Click me</Button>
 * <Button variant="outline" shape="sharp" asChild>
 *   <a href="/docs">Documentation</a>
 * </Button>
 */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, shape, asChild = false, ...props }, ref) => {
        const Comp = asChild ? Slot : 'button';
        return (
            <Comp
                className={cn(buttonVariants({ variant, size, shape, className }))}
                ref={ref}
                {...props}
            />
        );
    },
);

Button.displayName = 'Button';

export { Button, buttonVariants };
