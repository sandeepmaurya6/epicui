import type { Meta, StoryObj } from '@storybook/react';
import { Switch, Label } from '@epicui/ui';

const meta: Meta<typeof Switch> = {
    title: 'Components/Switch',
    component: Switch,
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Checked: Story = {
    args: { defaultChecked: true },
};

export const Disabled: Story = {
    args: { disabled: true },
};

export const WithLabel: Story = {
    render: () => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Switch id="airplane-mode" />
            <Label htmlFor="airplane-mode">Airplane mode</Label>
        </div>
    ),
};
