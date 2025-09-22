# Frontend Architecture Plan

## Project Structure

```
next-frontend/
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── globals.css              # Global styles & Tailwind imports
│   │   ├── layout.tsx               # Root layout with providers
│   │   ├── page.tsx                 # Home page
│   │   ├── search/
│   │   │   ├── page.tsx            # Search results page
│   │   │   └── loading.tsx         # Search loading UI
│   │   ├── words/
│   │   │   ├── [text]/
│   │   │   │   ├── page.tsx        # Word detail page
│   │   │   │   ├── loading.tsx     # Word loading UI
│   │   │   │   └── not-found.tsx   # Word not found page
│   │   │   └── new/
│   │   │       └── page.tsx        # Add new word page
│   │   ├── categories/
│   │   │   ├── page.tsx            # Categories overview
│   │   │   └── [type]/
│   │   │       └── page.tsx        # Category-specific words
│   │   └── api/                     # API route handlers (if needed)
│   ├── components/                   # Reusable UI components
│   │   ├── ui/                      # Basic UI primitives
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Skeleton.tsx
│   │   │   └── index.ts            # Re-exports
│   │   ├── forms/                   # Form-specific components
│   │   │   ├── WordForm.tsx
│   │   │   ├── SearchForm.tsx
│   │   │   └── FormField.tsx
│   │   ├── layout/                  # Layout components
│   │   │   ├── Header.tsx
│   │   │   ├── Navigation.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Sidebar.tsx
│   │   ├── word/                    # Word-specific components
│   │   │   ├── WordCard.tsx
│   │   │   ├── WordDetail.tsx
│   │   │   ├── WordList.tsx
│   │   │   ├── RelationshipView.tsx
│   │   │   └── ConjugationTable.tsx
│   │   └── search/                  # Search-related components
│   │       ├── SearchBar.tsx
│   │       ├── SearchResults.tsx
│   │       ├── SearchFilters.tsx
│   │       └── SearchSuggestions.tsx
│   ├── lib/                         # Utility libraries
│   │   ├── api/                     # API client and utilities
│   │   │   ├── client.ts           # HTTP client configuration
│   │   │   ├── endpoints.ts        # API endpoint definitions
│   │   │   ├── queries.ts          # React Query hooks
│   │   │   └── types.ts            # API response types
│   │   ├── validations/             # Form validation schemas
│   │   │   ├── word.ts
│   │   │   ├── search.ts
│   │   │   └── common.ts
│   │   ├── utils/                   # Utility functions
│   │   │   ├── cn.ts               # className utility
│   │   │   ├── format.ts           # Text formatting
│   │   │   ├── search.ts           # Search utilities
│   │   │   └── constants.ts        # App constants
│   │   └── hooks/                   # Custom React hooks
│   │       ├── useDebounce.ts
│   │       ├── useLocalStorage.ts
│   │       ├── useSearch.ts
│   │       └── useTheme.ts
│   ├── providers/                   # Context providers
│   │   ├── QueryProvider.tsx       # React Query provider
│   │   ├── ThemeProvider.tsx       # Theme/dark mode provider
│   │   └── ToastProvider.tsx       # Toast notification provider
│   └── types/                       # TypeScript type definitions
│       ├── api.ts                  # API-related types
│       ├── common.ts               # Common types
│       └── ui.ts                   # UI component types
├── public/                          # Static assets
│   ├── icons/                      # Custom SVG icons
│   └── images/                     # Images and illustrations
├── package.json
├── next.config.ts
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## Technology Stack

### Core Framework

- **Next.js 15** with App Router for server-side rendering and routing
- **React 19** for component-based UI
- **TypeScript** for type safety and better development experience

### Styling & UI

- **Tailwind CSS v4** for utility-first styling
- **Tailwind CSS Forms** for enhanced form styling
- **Lucide React** for consistent iconography
- **Framer Motion** for animations and transitions

### State Management & Data Fetching

- **TanStack Query (React Query)** for server state management
- **Zustand** for client-side state (if needed)
- **React Hook Form** with Zod for form management

### Validation & Types

- **Zod** for runtime validation (matching backend)
- **TypeScript** for compile-time type checking

### Development Tools

- **ESLint** with Next.js config for code quality
- **Prettier** for code formatting
- **Husky** for git hooks
- **Lint-staged** for pre-commit linting

## State Management Strategy

### Server State (TanStack Query)

- Word data and relationships
- Search results and pagination
- Category data
- Recent activity

### Client State (React State/Zustand)

- UI state (modals, dropdowns, loading states)
- Form state (managed by React Hook Form)
- Theme preferences
- User preferences (search filters, layout)

### Local Storage

- Theme preference (dark/light mode)
- Recent searches
- User preferences
- Draft form data

## API Integration Architecture

### HTTP Client Setup

```typescript
// lib/api/client.ts
import axios from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

// Request interceptor for auth tokens (future)
apiClient.interceptors.request.use((config) => {
  // Add auth token if available
  return config;
});

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle global errors
    return Promise.reject(error);
  },
);
```

### API Endpoints

```typescript
// lib/api/endpoints.ts
export const endpoints = {
  words: {
    list: "/words",
    search: "/words/search",
    detail: (text: string) => `/words/${encodeURIComponent(text)}`,
    relationships: (text: string, degree: "first" | "second") =>
      `/words/${encodeURIComponent(text)}/relationships/${degree}-degree`,
    create: "/words",
    bulkCreate: "/words/bulk",
  },
  verbs: {
    list: "/verbs",
    create: "/verbs",
    bulkCreate: "/verbs/bulk",
    sampleData: "/verbs/sample-data",
  },
  // Similar for nouns, adjectives, etc.
} as const;
```

### React Query Hooks

```typescript
// lib/api/queries.ts
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "./client";
import { endpoints } from "./endpoints";

// Query keys for caching
export const queryKeys = {
  words: {
    all: ["words"] as const,
    lists: () => [...queryKeys.words.all, "list"] as const,
    list: (filters: SearchFilters) => [...queryKeys.words.lists(), filters] as const,
    details: () => [...queryKeys.words.all, "detail"] as const,
    detail: (text: string) => [...queryKeys.words.details(), text] as const,
    relationships: (text: string, degree: string) =>
      [...queryKeys.words.detail(text), "relationships", degree] as const,
  },
} as const;

// Custom hooks
export const useWords = (filters: SearchFilters) => {
  return useQuery({
    queryKey: queryKeys.words.list(filters),
    queryFn: () => apiClient.get(endpoints.words.list, { params: filters }),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useWord = (text: string) => {
  return useQuery({
    queryKey: queryKeys.words.detail(text),
    queryFn: () => apiClient.get(endpoints.words.detail(text)),
    enabled: !!text,
  });
};

export const useWordRelationships = (text: string, degree: "first" | "second" = "first") => {
  return useQuery({
    queryKey: queryKeys.words.relationships(text, degree),
    queryFn: () => apiClient.get(endpoints.words.relationships(text, degree)),
    enabled: !!text,
  });
};

export const useCreateWord = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (wordData: CreateWordType) => apiClient.post(endpoints.words.create, wordData),
    onSuccess: () => {
      // Invalidate and refetch word lists
      queryClient.invalidateQueries({ queryKey: queryKeys.words.lists() });
    },
  });
};
```

## Component Architecture

### Component Hierarchy

```
App
├── Providers (Query, Theme, Toast)
├── Layout
│   ├── Header
│   │   ├── Navigation
│   │   ├── SearchBar
│   │   └── ThemeToggle
│   ├── Main Content
│   └── Footer
└── Pages
    ├── Home
    │   ├── Hero
    │   ├── QuickStats
    │   ├── FeaturedWord
    │   └── RecentActivity
    ├── Search
    │   ├── SearchFilters
    │   ├── SearchResults
    │   │   └── WordCard[]
    │   └── Pagination
    ├── WordDetail
    │   ├── WordHeader
    │   ├── WordTabs
    │   │   ├── Forms
    │   │   ├── Relationships
    │   │   ├── Examples
    │   │   └── Etymology
    │   └── ActionButtons
    └── AddWord
        ├── MultiStepForm
        ├── FormValidation
        └── ProgressIndicator
```

### Design Patterns

#### Compound Components

```typescript
// Word detail with compound pattern
export const WordDetail = ({ children }: { children: React.ReactNode }) => {
  return <div className="word-detail">{children}</div>;
};

WordDetail.Header = WordHeader;
WordDetail.Tabs = WordTabs;
WordDetail.Actions = WordActions;

// Usage
<WordDetail>
  <WordDetail.Header word={word} />
  <WordDetail.Tabs word={word} />
  <WordDetail.Actions word={word} />
</WordDetail>;
```

#### Render Props

```typescript
// Search with render props for flexibility
export const Search = ({ children }: { children: (state: SearchState) => React.ReactNode }) => {
  const [query, setQuery] = useState("");
  const { data, isLoading, error } = useWords({ query });

  return children({ query, setQuery, data, isLoading, error });
};

// Usage
<Search>
  {({ query, setQuery, data, isLoading }) => (
    <>
      <SearchBar value={query} onChange={setQuery} />
      {isLoading ? <Skeleton /> : <SearchResults results={data} />}
    </>
  )}
</Search>;
```

## Performance Optimization

### Code Splitting

- Route-based code splitting with Next.js App Router
- Component-level lazy loading for heavy components
- Dynamic imports for non-critical features

### Caching Strategy

- React Query for API response caching
- Next.js built-in caching for static assets
- Browser caching for fonts and images

### Bundle Optimization

- Tree shaking for unused code
- Next.js automatic bundle optimization
- Dynamic imports for large libraries

### Image Optimization

- Next.js Image component for automatic optimization
- WebP format support
- Responsive images with srcset

## Error Handling

### Error Boundaries

```typescript
// components/ErrorBoundary.tsx
export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Error caught by boundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback onRetry={() => this.setState({ hasError: false })} />;
    }

    return this.props.children;
  }
}
```

### API Error Handling

- Global error interceptor in axios
- React Query error handling
- User-friendly error messages
- Retry mechanisms for failed requests

## Testing Strategy

### Unit Tests

- Jest for testing utilities and pure functions
- React Testing Library for component testing
- Mock Service Worker (MSW) for API mocking

### Integration Tests

- End-to-end user flows
- API integration testing
- Form submission and validation

### Accessibility Testing

- Automated a11y testing with axe-core
- Keyboard navigation testing
- Screen reader compatibility

## Deployment & Environment

### Environment Variables

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
```

### Build Configuration

```typescript
// next.config.ts
const nextConfig = {
  experimental: {
    turbo: true,
  },
  images: {
    domains: ["localhost"],
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${process.env.API_URL}/:path*`,
      },
    ];
  },
};

export default nextConfig;
```

This architecture provides a scalable, maintainable foundation for the Dutch Dictionary frontend with clear separation of concerns, type safety, and excellent developer experience.
