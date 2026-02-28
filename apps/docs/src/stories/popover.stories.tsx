import type { Meta, StoryObj } from '@storybook/react';
import { Popover, PopoverContent, PopoverTrigger, Button, Input, Label } from '@epicui/ui';

const meta: Meta = {
    title: 'Components/Popover',
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => (
        <Popover>
            <PopoverTrigger asChild>
                <Button variant="outline">Open popover</Button>
            </PopoverTrigger>
            <PopoverContent>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <p style={{ fontSize: '0.875rem', fontWeight: 600 }}>Dimensions</p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <Label htmlFor="width">Width</Label>
                        <Input id="width" defaultValue="100%" />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <Label htmlFor="height">Height</Label>
                        <Input id="height" defaultValue="auto" />
                    </div>
                </div>
            </PopoverContent>
        </Popover>
    ),
};
