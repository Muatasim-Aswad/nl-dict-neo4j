"use client";

import { useState } from "react";
import { useWordSearch } from "@/lib/api/queries";
import { useDebounce } from "@/lib/hooks/useDebounce";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export function SearchInterface() {
  const [query, setQuery] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const debouncedQuery = useDebounce(query, 500);

  const {
    data: searchResults,
    isLoading,
    error,
  } = useWordSearch(isSubmitted && debouncedQuery.length > 2 ? debouncedQuery : "", {});

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setIsSubmitted(true);
    }
  };

  return (
    <div className="space-y-6">
      {/* Search Form */}
      <form onSubmit={handleSearch} className="space-y-4">
        <div className="flex gap-2">
          <Input
            placeholder="Search for Dutch words..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1"
          />
          <Button type="submit" disabled={!query.trim()}>
            Search
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">
          Try searching for words, meanings, or even partial matches.
        </p>
      </form>

      {/* Search Results */}
      {isSubmitted && (
        <div className="space-y-4">
          {isLoading ? (
            <div className="space-y-2">
              <p className="text-muted-foreground">Searching...</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Card key={i}>
                    <CardHeader>
                      <div className="animate-pulse space-y-2">
                        <div className="h-4 bg-muted rounded w-3/4"></div>
                        <div className="h-3 bg-muted rounded w-1/2"></div>
                      </div>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </div>
          ) : error ? (
            <Card>
              <CardContent className="flex items-center justify-center py-8">
                <div className="text-center space-y-2">
                  <p className="text-destructive">Search failed</p>
                  <p className="text-sm text-muted-foreground">
                    Please try again with a different search term
                  </p>
                </div>
              </CardContent>
            </Card>
          ) : searchResults && searchResults.words.length > 0 ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  Found {searchResults.total} results for &quot;{debouncedQuery}&quot;
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {searchResults.words.map((word) => (
                  <Card
                    key={word.text}
                    className="hover:shadow-md transition-shadow cursor-pointer"
                  >
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{word.text}</CardTitle>
                        <Badge
                          variant={
                            (word.form?.[0] as
                              | "verb"
                              | "noun"
                              | "adjective"
                              | "adverb"
                              | "phrase"
                              | "sentence") || "outline"
                          }
                        >
                          {word.form?.[0] || "word"}
                        </Badge>
                      </div>
                      {word.article && (
                        <p className="text-sm text-muted-foreground">{word.article}</p>
                      )}
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-1">
                        {word.irregular && (
                          <Badge variant="outline" className="text-xs">
                            irregular
                          </Badge>
                        )}
                        {word.separable && (
                          <Badge variant="outline" className="text-xs">
                            separable
                          </Badge>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {searchResults.suggestions && searchResults.suggestions.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Suggestions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {searchResults.suggestions.map((suggestion) => (
                        <Button
                          key={suggestion}
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setQuery(suggestion);
                            setIsSubmitted(true);
                          }}
                        >
                          {suggestion}
                        </Button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          ) : (
            <Card>
              <CardContent className="flex items-center justify-center py-8">
                <div className="text-center space-y-2">
                  <p className="text-muted-foreground">No results found</p>
                  <p className="text-sm text-muted-foreground">
                    Try using different keywords or check your spelling
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
