import type { Meta, StoryObj } from '@storybook/react';
import { Separator } from '@epicui/ui';

const meta: Meta<typeof Separator> = {
    title: 'Components/Separator',
    component: Separator,
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
    render: () => (
        <div style={{ width: '20rem' }}>
            <p style={{ fontSize: '0.875rem' }}>Above the separator</p>
            <Separator style={{ margin: '1rem 0' }} />
            <p style={{ fontSize: '0.875rem' }}>Below the separator</p>
        </div>
    ),
};

export const Vertical: Story = {
    render: () => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', height: '2rem' }}>
            <span style={{ fontSize: '0.875rem' }}>Blog</span>
            <Separator orientation="vertical" />
            <span style={{ fontSize: '0.875rem' }}>Docs</span>
            <Separator orientation="vertical" />
            <span style={{ fontSize: '0.875rem' }}>Source</span>
        </div>
    ),
};
