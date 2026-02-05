# Expo Template

React Native Expo template with:
- **Apollo GraphQL** - GraphQL client with codegen
- **NativeWind** - Tailwind CSS for React Native
- **UI Components** - Pre-built UI components (Button, Input, Card, etc.)
- **Navigation** - React Navigation with bottom tabs
- **State Management** - Zustand
- **Icons** - Lucide icons + custom SVG support

## Quick Start

```bash
# 1. Copy this template
cp -r expo-template my-new-app
cd my-new-app

# 2. Update app config
# Edit app.config.js - change APP_NAME, APP_SLUG, BUNDLE_ID

# 3. Update package.json
# Change "name" field

# 4. Install dependencies
pnpm install

# 5. Setup environment
cp .env.example .env
# Edit .env with your API URLs

# 6. Start development
pnpm start
```

## Project Structure

```
src/
├── assets/
│   └── icons/          # Custom SVG icons
├── components/
│   ├── icons.tsx       # Icon exports (lucide + custom)
│   └── ui/             # UI components
│       ├── button.tsx
│       ├── input.tsx
│       ├── card.tsx
│       └── ...
├── lib/
│   ├── accessibility.ts
│   ├── constants.ts    # API URLs
│   ├── context/
│   │   └── apollo/     # Apollo client setup
│   └── utils/
│       ├── cn.ts       # className utility
│       └── icon.ts     # iconWithClassName
├── navigation/
│   ├── MainTabs.tsx
│   ├── RootNavigator.tsx
│   └── types.ts
├── screens/
├── store/              # Zustand stores
└── theme/
    └── typography.ts
```

## GraphQL Setup

1. Add your `schema.graphql` file to the project root
2. Run `pnpm codegen` to generate types
3. Use queries/mutations:

```tsx
import { graphql } from '@/gql';
import { useQuery } from '@apollo/client';

const MyQuery = graphql(`
  query GetItems {
    items {
      id
      name
    }
  }
`);

function MyComponent() {
  const { data, loading } = useQuery(MyQuery);
}
```

## UI Components Usage

```tsx
import { Button, Input, Card, Text, Badge } from '@/components/ui';
import { Home, Search, Heart } from '@/components/icons';

<Button variant="default" size="lg">
  <Text>Click me</Text>
</Button>

<Input placeholder="Enter text" />

<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>
    <Text>Content</Text>
  </CardContent>
</Card>

<Home className="text-primary" size={24} />
```

## Adding Custom Icons

1. Create SVG component in `src/assets/icons/`
2. Export from `src/assets/icons/index.ts`
3. Add to `src/components/icons.tsx` with `iconWithClassName`

## Scripts

```bash
pnpm start          # Start Expo dev server
pnpm ios            # Run on iOS
pnpm android        # Run on Android
pnpm tsc:check      # TypeScript check
pnpm lint           # Lint code
pnpm format         # Format code
pnpm codegen        # Generate GraphQL types
pnpm prebuild       # Generate native projects
pnpm build:dev      # EAS build (development)
pnpm build:prod     # EAS build (production)
```

## Environment Variables

```env
EXPO_PUBLIC_API_URL=http://localhost:4000
EXPO_PUBLIC_WS_URL=ws://localhost:4000
```
