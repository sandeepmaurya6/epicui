import type { Meta, StoryObj } from '@storybook/react';
import { Input } from '@epicui/ui';

const meta: Meta<typeof Input> = {
    title: 'Components/Input',
    component: Input,
    tags: ['autodocs'],
    args: { placeholder: 'Type something...' },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Disabled: Story = {
    args: { disabled: true, placeholder: 'Disabled input' },
};

export const WithValue: Story = {
    args: { defaultValue: 'Hello world' },
};

export const Email: Story = {
    args: { type: 'email', placeholder: 'you@example.com' },
};

export const Password: Story = {
    args: { type: 'password', placeholder: 'Enter password' },
};

export const File: Story = {
    args: { type: 'file' },
};
