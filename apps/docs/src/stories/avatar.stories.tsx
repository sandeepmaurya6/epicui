import type { Meta, StoryObj } from '@storybook/react';
import { Avatar, AvatarImage, AvatarFallback } from '@epicui/ui';

const meta: Meta<typeof Avatar> = {
    title: 'Components/Avatar',
    component: Avatar,
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const WithFallback: Story = {
    render: () => (
        <Avatar>
            <AvatarFallback>JD</AvatarFallback>
        </Avatar>
    ),
};

export const WithImage: Story = {
    render: () => (
        <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" />
            <AvatarFallback>SC</AvatarFallback>
        </Avatar>
    ),
};

export const Sizes: Story = {
    render: () => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Avatar style={{ width: '2rem', height: '2rem' }}>
                <AvatarFallback style={{ fontSize: '0.625rem' }}>XS</AvatarFallback>
            </Avatar>
            <Avatar>
                <AvatarFallback>MD</AvatarFallback>
            </Avatar>
            <Avatar style={{ width: '3.5rem', height: '3.5rem' }}>
                <AvatarFallback style={{ fontSize: '1rem' }}>LG</AvatarFallback>
            </Avatar>
        </div>
    ),
};
