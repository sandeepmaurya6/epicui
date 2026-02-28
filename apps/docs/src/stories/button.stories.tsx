import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '@epicui/ui';

const meta: Meta<typeof Button> = {
    title: 'Components/Button',
    component: Button,
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: 'select',
            options: ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link'],
            description: 'The visual style variant of the button',
        },
        size: {
            control: 'select',
            options: ['xs', 'sm', 'default', 'lg', 'icon'],
            description: 'The size of the button',
        },
        shape: {
            control: 'select',
            options: ['sharp', 'slight', 'rounded'],
            description: 'The border-radius shape of the button',
        },
        disabled: {
            control: 'boolean',
            description: 'Whether the button is disabled',
        },
        asChild: {
            control: 'boolean',
            description: 'Render as child element (polymorphic)',
        },
    },
    args: {
        children: 'Button',
        variant: 'default',
        size: 'default',
        shape: 'slight',
        disabled: false,
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

/** The default button style — primary action. */
export const Default: Story = {
    args: {
        children: 'Primary Action',
    },
};

/** Destructive variant for dangerous or irreversible actions. */
export const Destructive: Story = {
    args: {
        variant: 'destructive',
        children: 'Delete Item',
    },
};

/** Outline variant for secondary emphasis with a border. */
export const Outline: Story = {
    args: {
        variant: 'outline',
        children: 'Outline',
    },
};

/** Secondary variant for less prominent actions. */
export const Secondary: Story = {
    args: {
        variant: 'secondary',
        children: 'Secondary',
    },
};

/** Ghost variant — no background, used for toolbars and inline actions. */
export const Ghost: Story = {
    args: {
        variant: 'ghost',
        children: 'Ghost',
    },
};

/** Link variant — styled as a text link. */
export const Link: Story = {
    args: {
        variant: 'link',
        children: 'Link Button',
    },
};

/** Small size variant. */
export const Small: Story = {
    args: {
        size: 'sm',
        children: 'Small',
    },
};

/** Large size variant. */
export const Large: Story = {
    args: {
        size: 'lg',
        children: 'Large',
    },
};

/** Icon-only button (square). */
export const Icon: Story = {
    args: {
        size: 'icon',
        children: '★',
    },
};

/** Disabled state across variants. */
export const Disabled: Story = {
    args: {
        disabled: true,
        children: 'Disabled',
    },
};

/** Showcase of all variants side by side. */
export const AllVariants: Story = {
    render: () => (
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <Button variant="default">Default</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
        </div>
    ),
};

/** Showcase of all sizes side by side. */
export const AllSizes: Story = {
    render: () => (
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <Button size="xs">XSmall</Button>
            <Button size="sm">Small</Button>
            <Button size="default">Default</Button>
            <Button size="lg">Large</Button>
            <Button size="icon">★</Button>
        </div>
    ),
};

/** Sharp shape — square corners, all 5 sizes. */
export const ShapeSharp: Story = {
    render: () => (
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <Button shape="sharp" size="xs">XSmall</Button>
            <Button shape="sharp" size="sm">Small</Button>
            <Button shape="sharp" size="default">Default</Button>
            <Button shape="sharp" size="lg">Large</Button>
            <Button shape="sharp" size="icon">★</Button>
        </div>
    ),
};

/** Slight shape — subtle rounding (default), all 5 sizes. */
export const ShapeSlight: Story = {
    render: () => (
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <Button shape="slight" size="xs">XSmall</Button>
            <Button shape="slight" size="sm">Small</Button>
            <Button shape="slight" size="default">Default</Button>
            <Button shape="slight" size="lg">Large</Button>
            <Button shape="slight" size="icon">★</Button>
        </div>
    ),
};

/** Rounded shape — pill-shaped, all 5 sizes. */
export const ShapeRounded: Story = {
    render: () => (
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <Button shape="rounded" size="xs">XSmall</Button>
            <Button shape="rounded" size="sm">Small</Button>
            <Button shape="rounded" size="default">Default</Button>
            <Button shape="rounded" size="lg">Large</Button>
            <Button shape="rounded" size="icon">★</Button>
        </div>
    ),
};

/** All 3 shapes compared at default size. */
export const AllShapes: Story = {
    render: () => (
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <Button shape="sharp">Sharp</Button>
            <Button shape="slight">Slight</Button>
            <Button shape="rounded">Rounded</Button>
        </div>
    ),
};
