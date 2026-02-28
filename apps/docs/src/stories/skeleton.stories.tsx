import type { Meta, StoryObj } from '@storybook/react';
import { Skeleton } from '@epicui/ui';

const meta: Meta<typeof Skeleton> = {
    title: 'Components/Skeleton',
    component: Skeleton,
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: { style: { width: '16rem', height: '1.25rem' } },
};

export const CardSkeleton: Story = {
    render: () => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', width: '22rem' }}>
            <Skeleton style={{ height: '12rem', width: '100%', borderRadius: '0.75rem' }} />
            <Skeleton style={{ height: '1.25rem', width: '60%' }} />
            <Skeleton style={{ height: '1rem', width: '40%' }} />
        </div>
    ),
};

export const AvatarSkeleton: Story = {
    render: () => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Skeleton style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%' }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <Skeleton style={{ height: '1rem', width: '10rem' }} />
                <Skeleton style={{ height: '0.875rem', width: '7rem' }} />
            </div>
        </div>
    ),
};
