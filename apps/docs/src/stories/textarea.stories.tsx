import type { Meta, StoryObj } from '@storybook/react';
import { Textarea } from '@epicui/ui';

const meta: Meta<typeof Textarea> = {
    title: 'Components/Textarea',
    component: Textarea,
    tags: ['autodocs'],
    args: { placeholder: 'Type your message...' },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Disabled: Story = {
    args: { disabled: true, placeholder: 'Disabled textarea' },
};

export const WithValue: Story = {
    args: { defaultValue: 'This is some pre-filled content in the textarea.' },
};

export const Tall: Story = {
    args: { rows: 8, placeholder: 'A taller textarea...' },
};
