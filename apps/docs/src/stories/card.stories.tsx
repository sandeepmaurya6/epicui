import type { Meta, StoryObj } from '@storybook/react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Button, Badge } from '@epicui/ui';

const meta: Meta<typeof Card> = {
    title: 'Components/Card',
    component: Card,
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => (
        <Card style={{ width: '24rem' }}>
            <CardHeader>
                <CardTitle>Notification settings</CardTitle>
                <CardDescription>Choose how you want to be notified.</CardDescription>
            </CardHeader>
            <CardContent>
                <p style={{ fontSize: '0.875rem' }}>
                    You can manage your notification preferences from your account settings at any time.
                </p>
            </CardContent>
            <CardFooter style={{ gap: '0.5rem' }}>
                <Button variant="outline" size="sm">Cancel</Button>
                <Button size="sm">Save</Button>
            </CardFooter>
        </Card>
    ),
};

export const WithBadge: Story = {
    render: () => (
        <Card style={{ width: '22rem' }}>
            <CardHeader>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <CardTitle>Team plan</CardTitle>
                    <Badge variant="success">Active</Badge>
                </div>
                <CardDescription>$49 / month · Up to 25 members</CardDescription>
            </CardHeader>
            <CardContent>
                <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)' }}>
                    Renews on March 15, 2026.
                </p>
            </CardContent>
        </Card>
    ),
};
