# Contracts Package

Shared API contracts using Zod schemas and typescript for type-safe communication between frontend and backend.

Mainly this package will provide the zod schemas and/or types that represent the DTOs (request and response data) in a tree shakable way.

## Development

```bash
# From contracts directory
pnpm dev          # Watch mode - rebuilds on changes
pnpm build        # Build once
pnpm lint         # Run ESLint
```

## Project Structure

```
src/
├── common.ts                    # Shared response envelopes and utilities
├── endpoints/
│   └── x/bulk/index.ts  # Example file for /x/bulk endpoint DTOs (t)
└── index.ts                   # Main exports
```

## Adding New Contracts

When adding a new API endpoint, you need to update multiple places:

### 1. Create Contract Definition

Create `src/endpoints/<path>/index.ts` - The directory structure should mirror the actual API endpoint path for tree-shaking and clarity.

### 2. Export in Main Index

Add exports to `src/index.ts`.

### 3. Add Package Exports

Update `package.json` exports section with the new endpoint path.

### 4. Add To tsup Entries

Add the new endpoint path to the `tsup` entries in `tsup.config.ts` for building.

### 5. Implement Backend Module

Create the corresponding NestJS module in backend.

### 6. Use in Frontend

Import and use the types in frontend services.

## Build Process

The package uses `tsup` to generate:

- **CommonJS**: `dist/*.js`
- **ESM**: `dist/*.mjs`
- **Types**: `dist/*.d.ts`

This ensures compatibility with both (ESM) and (CommonJS) while providing full TypeScript support.

## Watch Mode Development

When working on contracts:

1. Run `pnpm dev` in contracts package (rebuilds automatically)
2. Changes are immediately available to frontend/backend
3. TypeScript will show errors if contracts are broken
