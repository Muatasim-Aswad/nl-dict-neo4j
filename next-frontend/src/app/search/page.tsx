import { Suspense } from "react";
import { SearchInterface } from "@/components/search/SearchInterface";
import { Skeleton } from "@/components/ui/Skeleton";

export default function SearchPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Search Dictionary</h1>
          <p className="text-muted-foreground">
            Find Dutch words by meaning, form, or relationship.
          </p>
        </div>

        {/* Search Interface */}
        <Suspense fallback={<SearchSkeleton />}>
          <SearchInterface />
        </Suspense>
      </div>
    </div>
  );
}

function SearchSkeleton() {
  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <Skeleton className="h-12 w-full" />
        <div className="flex gap-2">
          <Skeleton className="h-8 w-20" />
          <Skeleton className="h-8 w-24" />
          <Skeleton className="h-8 w-20" />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-24 w-full" />
        ))}
      </div>
    </div>
  );
}
