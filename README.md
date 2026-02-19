# Epic UI

A scalable, accessible React component library built with industry best practices — inspired by [shadcn/ui](https://ui.shadcn.com).

## Architecture

| Package | Description |
|---------|-------------|
| `@epicui/ui` | Core component library (Button, Input, etc.) |
| `@epicui/tokens` | Design tokens as CSS custom properties |
| `@epicui/utils` | Shared utilities (`cn`, `cva`) |
| `docs` | Storybook documentation site |

## Tech Stack

- **Monorepo**: Turborepo + pnpm workspaces
- **Components**: React 19 + TypeScript
- **Styling**: Tailwind CSS v4 + CSS variables
- **Variants**: class-variance-authority (CVA)
- **Primitives**: Radix UI
- **Bundling**: tsup (esbuild)
- **Docs**: Storybook 8
- **Versioning**: Changesets

## Getting Started

```bash
# Install dependencies
pnpm install

# Build all packages
pnpm build

# Start Storybook
pnpm dev
```

## Project Structure

```
epicui/
├── apps/
│   └── docs/              # Storybook documentation
├── packages/
│   ├── ui/                # Component library
│   ├── tokens/            # Design tokens (CSS variables)
│   └── utils/             # Shared utilities
├── turbo.json             # Turborepo config
├── pnpm-workspace.yaml    # Workspace definition
└── package.json           # Root scripts
```

## Adding a New Component

1. Create `packages/ui/src/components/my-component.tsx`
2. Export from `packages/ui/src/index.ts`
3. Add stories in `apps/docs/src/stories/my-component.stories.tsx`
4. Run `pnpm dev` to preview in Storybook

## License

MIT
