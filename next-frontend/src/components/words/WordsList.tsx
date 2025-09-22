"use client";

import { useState } from "react";
import { useWords } from "@/lib/api/queries";
import { useDebounce } from "@/lib/hooks/useDebounce";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Skeleton } from "@/components/ui/Skeleton";
import type { WordType } from "@/types/common";

const WORD_TYPES: { value: WordType | "all"; label: string }[] = [
  { value: "all", label: "All Types" },
  { value: "verb", label: "Verbs" },
  { value: "noun", label: "Nouns" },
  { value: "adjective", label: "Adjectives" },
  { value: "adverb", label: "Adverbs" },
  { value: "phrase", label: "Phrases" },
  { value: "sentence", label: "Sentences" },
];

export function WordsList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState<WordType | "all">("all");
  const debouncedSearch = useDebounce(searchTerm, 300);

  const {
    data: words,
    isLoading,
    error,
  } = useWords({
    query: debouncedSearch,
    category:
      selectedType === "all"
        ? "all"
        : (`${selectedType}s` as
            | "verbs"
            | "nouns"
            | "adjectives"
            | "adverbs"
            | "phrases"
            | "sentences"),
    limit: 50,
  });

  const handleTypeFilter = (type: WordType | "all") => {
    setSelectedType(type);
  };

  if (error) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-8">
          <div className="text-center space-y-2">
            <p className="text-destructive">Failed to load words</p>
            <p className="text-sm text-muted-foreground">
              Please check your connection and try again
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <Input
            placeholder="Search words..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {WORD_TYPES.map((type) => (
            <Button
              key={type.value}
              variant={selectedType === type.value ? "primary" : "outline"}
              size="sm"
              onClick={() => handleTypeFilter(type.value)}
            >
              {type.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Results */}
      {isLoading ? (
        <WordsListSkeleton />
      ) : words && words.words.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {words.words.map((word) => (
            <WordCard key={word.text} word={word} />
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="flex items-center justify-center py-8">
            <div className="text-center space-y-2">
              <p className="text-muted-foreground">No words found</p>
              <p className="text-sm text-muted-foreground">Try adjusting your search or filters</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

interface WordCardProps {
  word: {
    text: string;
    form?: string[];
    type?: string[];
    irregular?: boolean;
    separable?: boolean;
    article?: string;
  };
}

function WordCard({ word }: WordCardProps) {
  // Determine the primary type for badge display
  const primaryType = word.form?.[0] || word.type?.[0] || "word";

  return (
    <Card className="hover:shadow-md transition-shadow cursor-pointer">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{word.text}</CardTitle>
          <Badge variant={primaryType as WordType}>{primaryType}</Badge>
        </div>
        {word.article && <p className="text-sm text-muted-foreground">{word.article}</p>}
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
  );
}

function WordsListSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: 9 }).map((_, i) => (
        <Card key={i}>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <Skeleton className="h-5 w-24" />
              <Skeleton className="h-5 w-16" />
            </div>
          </CardHeader>
          <CardContent>
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-3/4" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
