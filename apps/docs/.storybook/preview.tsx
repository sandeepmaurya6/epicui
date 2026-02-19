import type { Preview } from '@storybook/react';
import { withThemeByClassName } from '@storybook/addon-themes';
import '../src/styles.css';

const preview: Preview = {
    parameters: {
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },
        layout: 'centered',
        backgrounds: {
            disable: true,
        },
    },
    decorators: [
        withThemeByClassName({
            themes: {
                Light: '',
                Dark: 'dark',
            },
            defaultTheme: 'Light',
        }),
        (Story) => (
            <div
                style={{
                    fontFamily: 'var(--font-sans)',
                    color: 'hsl(var(--foreground))',
                    backgroundColor: 'hsl(var(--background))',
                    padding: '2rem',
                    borderRadius: '0.5rem',
                    minWidth: '320px',
                }}
            >
                <Story />
            </div>
        ),
    ],
};

export default preview;
