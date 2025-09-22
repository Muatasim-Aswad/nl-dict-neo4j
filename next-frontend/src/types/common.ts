// Common UI and application types

// Word types
export type WordType = "verb" | "noun" | "adjective" | "adverb" | "phrase" | "sentence";

export interface SearchFilters {
  query?: string;
  category?: "all" | "verbs" | "nouns" | "adjectives" | "adverbs" | "phrases" | "sentences";
  hasRelationships?: boolean;
  irregular?: boolean;
  separable?: boolean;
  forms?: string[];
  sort?: "alphabetical" | "recent" | "popular";
  order?: "asc" | "desc";
}

export interface SearchResult<T = Record<string, unknown>> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
  query: string;
  filters: SearchFilters;
}

export interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  hasMore: boolean;
  hasPrevious: boolean;
  totalPages: number;
}

export interface SortOption {
  value: string;
  label: string;
  direction?: "asc" | "desc";
}

export interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

// Theme types
export type Theme = "light" | "dark" | "system";

// Loading states
export type LoadingState = "idle" | "loading" | "success" | "error";

// Form states
export interface FormState<T = Record<string, unknown>> {
  data: T;
  errors: Record<string, string>;
  isValid: boolean;
  isDirty: boolean;
  isSubmitting: boolean;
}

// Modal and dialog types
export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

// Toast notification types
export type ToastType = "success" | "error" | "warning" | "info";

export interface ToastProps {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

// Navigation types
export interface NavItem {
  href: string;
  label: string;
  icon?: string;
  badge?: number;
  external?: boolean;
  disabled?: boolean;
}

export interface BreadcrumbItem {
  href?: string;
  label: string;
  current?: boolean;
}

// Component props helpers
export interface ComponentWithChildren {
  children: React.ReactNode;
}

export interface ComponentWithClassName {
  className?: string;
}

export interface ComponentWithTestId {
  "data-testid"?: string;
}

// Common component props
export type BaseProps = ComponentWithChildren & ComponentWithClassName & ComponentWithTestId;

// Size variants for components
export type Size = "xs" | "sm" | "md" | "lg" | "xl";

// Color variants for components
export type ColorVariant =
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "neutral";

// Button variants
export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "link";

// Input variants
export type InputVariant = "default" | "error" | "success";

// Card variants
export type CardVariant = "default" | "outlined" | "elevated";
