# Project Structure Documentation

## Directory Organization

This document explains the project structure for team collaboration.

### `/app` - Next.js Pages
All route pages using Next.js App Router:
- `dashboard/` - Dashboard page
- `organizations/` - Organizations management
- `users/` - User management
- `analytics/` - Analytics and insights
- `reports/` - Reports generation
- `settings/` - Application settings

### `/components` - Reusable Components

**`/layout`** - Layout components:
- `Sidebar.tsx` - Navigation sidebar
- `DashboardLayout.tsx` - Main layout wrapper

**`/common`** - Common UI components:
- `PageHeader.tsx` - Page header with title and actions
- `Card.tsx` - Content card container

### `/lib` - Core Libraries

**`/api`** - API configuration:
- `client.ts` - Axios instance with interceptors
- `service.ts` - Generic API methods

**`/config`** - Configuration:
- `env.ts` - Environment variables

**`/constants`** - Constants:
- `index.ts` - Menu items, API endpoints, app constants

**`/theme`** - Theme:
- `index.ts` - Colors, spacing, shadows, transitions

**`utils.ts`** - Utility functions

### `/types` - TypeScript Types
- `index.ts` - Shared interfaces and types

## Usage Guidelines

### Adding a New Page
1. Create `app/[page-name]/page.tsx`
2. Wrap with `DashboardLayout`
3. Add menu item to `lib/constants/index.ts`

### Creating Components
1. Place in `components/common/` or `components/layout/`
2. Use theme from `lib/theme/index.ts`
3. Add types to `types/index.ts`

### API Calls
```typescript
import apiService from '@/lib/api/service';

// GET request
const data = await apiService.get('/endpoint');

// POST request
const result = await apiService.post('/endpoint', { data });
```

### Using Theme
```typescript
import { theme } from '@/lib/theme';

<div style={{ backgroundColor: theme.colors.primary[500] }}>
```

## Environment Variables

Create `.env.local` with:
```
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080/api/v1
NEXT_PUBLIC_API_TIMEOUT=30000
NEXT_PUBLIC_APP_NAME=Alix
NEXT_PUBLIC_APP_VERSION=1.0.0
```
