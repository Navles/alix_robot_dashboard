# Alix Web Application

A modern Next.js application with sidebar navigation, API integration, and team-ready architecture.

## Features

- ✅ Sidebar navigation with 6 pages
- ✅ Axios API client with interceptors
- ✅ TypeScript for type safety
- ✅ Reusable component architecture
- ✅ Theme configuration
- ✅ Environment configuration

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Create environment file
# Copy the values below to .env.local
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080/api/v1
NEXT_PUBLIC_API_TIMEOUT=30000
NEXT_PUBLIC_APP_NAME=Alix
NEXT_PUBLIC_APP_VERSION=1.0.0

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Project Structure

```
├── app/                    # Next.js pages
├── components/             # Reusable components
│   ├── layout/            # Layout components
│   └── common/            # Common UI components
├── lib/                   # Core utilities
│   ├── api/              # API configuration
│   ├── config/           # Environment config
│   ├── constants/        # App constants
│   └── theme/            # Theme configuration
└── types/                # TypeScript types
```

See [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) for detailed documentation.

## Pages

- **Dashboard** - Overview with stats
- **Organizations** - Organization management
- **Users** - User management
- **Analytics** - Analytics and insights
- **Reports** - Report generation
- **Settings** - Application settings

## API Integration

The application uses Axios with interceptors for:
- Automatic token injection
- Error handling
- Request/response logging

```typescript
import apiService from '@/lib/api/service';

// Example usage
const data = await apiService.get('/organizations');
```

## Development

### Adding a New Page
1. Create page in `app/[page-name]/page.tsx`
2. Add menu item to `lib/constants/index.ts`
3. Use `DashboardLayout` wrapper

### Creating Components
1. Place in `components/common/` or `components/layout/`
2. Use theme from `lib/theme/index.ts`
3. Add types to `types/index.ts`

## Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

## Team Collaboration

This project is structured for 10+ developers:
- Clear separation of concerns
- Reusable components
- Type-safe interfaces
- Consistent theming
- Comprehensive documentation

## License

Private - Alix Application
