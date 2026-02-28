import type { Meta, StoryObj } from '@storybook/react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger, Button } from '@epicui/ui';

const meta: Meta = {
    title: 'Components/Tooltip',
    tags: ['autodocs'],
    decorators: [
        (Story) => (
            <TooltipProvider>
                <Story />
            </TooltipProvider>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => (
        <Tooltip>
            <TooltipTrigger asChild>
                <Button variant="outline">Hover me</Button>
            </TooltipTrigger>
            <TooltipContent>
                <p>This is a tooltip</p>
            </TooltipContent>
        </Tooltip>
    ),
};

export const Sides: Story = {
    render: () => (
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '3rem' }}>
            {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
                <Tooltip key={side}>
                    <TooltipTrigger asChild>
                        <Button variant="outline" size="sm">{side}</Button>
                    </TooltipTrigger>
                    <TooltipContent side={side}>
                        <p>Tooltip on the {side}</p>
                    </TooltipContent>
                </Tooltip>
            ))}
        </div>
    ),
};
