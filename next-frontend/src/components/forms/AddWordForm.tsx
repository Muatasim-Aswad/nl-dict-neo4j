"use client";

import { useState } from "react";
import { useCreateWord } from "@/lib/api/queries";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import type { WordType } from "@/types/common";
import type { Form } from "@/types/api";

const WORD_TYPES: { value: string; label: string }[] = [
  { value: "verb", label: "Verb" },
  { value: "noun", label: "Noun" },
  { value: "adjective", label: "Adjective" },
  { value: "adverb", label: "Adverb" },
  { value: "phrase", label: "Phrase" },
  { value: "sentence", label: "Sentence" },
];

export function AddWordForm() {
  const [formData, setFormData] = useState({
    text: "",
    form: [] as string[],
    irregular: false,
    separable: false,
    article: "",
  });

  const [selectedTypes, setSelectedTypes] = useState<Set<string>>(new Set());
  const { mutate: createWord, isPending, error } = useCreateWord();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.text.trim()) return;

    createWord(
      {
        text: formData.text.trim(),
        form: Array.from(selectedTypes) as Form[],
        irregular: formData.irregular,
        relationships: [],
      },
      {
        onSuccess: () => {
          // Reset form
          setFormData({
            text: "",
            form: [],
            irregular: false,
            separable: false,
            article: "",
          });
          setSelectedTypes(new Set());
        },
      },
    );
  };

  const toggleWordType = (type: string) => {
    const newTypes = new Set(selectedTypes);
    if (newTypes.has(type)) {
      newTypes.delete(type);
    } else {
      newTypes.add(type);
    }
    setSelectedTypes(newTypes);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Word Details</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Info */}
          <div className="space-y-4">
            <div>
              <label htmlFor="text" className="block text-sm font-medium mb-2">
                Dutch Word *
              </label>
              <Input
                id="text"
                placeholder="Enter Dutch word..."
                value={formData.text}
                onChange={(e) => setFormData((prev) => ({ ...prev, text: e.target.value }))}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Word Types *</label>
              <div className="flex flex-wrap gap-2">
                {WORD_TYPES.map((type) => (
                  <Button
                    key={type.value}
                    type="button"
                    variant={selectedTypes.has(type.value) ? "primary" : "outline"}
                    size="sm"
                    onClick={() => toggleWordType(type.value)}
                  >
                    {type.label}
                  </Button>
                ))}
              </div>
              {selectedTypes.size === 0 && (
                <p className="text-sm text-muted-foreground mt-1">Select at least one word type</p>
              )}
            </div>

            {/* Article for nouns */}
            {selectedTypes.has("noun") && (
              <div>
                <label htmlFor="article" className="block text-sm font-medium mb-2">
                  Article (for nouns)
                </label>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant={formData.article === "de" ? "primary" : "outline"}
                    size="sm"
                    onClick={() => setFormData((prev) => ({ ...prev, article: "de" }))}
                  >
                    de
                  </Button>
                  <Button
                    type="button"
                    variant={formData.article === "het" ? "primary" : "outline"}
                    size="sm"
                    onClick={() => setFormData((prev) => ({ ...prev, article: "het" }))}
                  >
                    het
                  </Button>
                </div>
              </div>
            )}

            {/* Additional Properties */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="irregular"
                  checked={formData.irregular}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, irregular: e.target.checked }))
                  }
                  className="rounded border-gray-300"
                />
                <label htmlFor="irregular" className="text-sm font-medium">
                  Irregular form
                </label>
              </div>

              {selectedTypes.has("verb") && (
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="separable"
                    checked={formData.separable}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, separable: e.target.checked }))
                    }
                    className="rounded border-gray-300"
                  />
                  <label htmlFor="separable" className="text-sm font-medium">
                    Separable verb
                  </label>
                </div>
              )}
            </div>
          </div>

          {/* Error Display */}
          {error && (
            <div className="p-4 bg-destructive/10 text-destructive rounded-md">
              <p className="text-sm">Failed to add word. Please try again.</p>
            </div>
          )}

          {/* Preview */}
          {formData.text && selectedTypes.size > 0 && (
            <div className="p-4 bg-muted rounded-md">
              <h4 className="font-medium mb-2">Preview:</h4>
              <div className="flex items-center gap-2">
                <span className="font-medium">{formData.text}</span>
                {formData.article && (
                  <span className="text-sm text-muted-foreground">({formData.article})</span>
                )}
                <div className="flex gap-1">
                  {Array.from(selectedTypes).map((type) => (
                    <Badge key={type} variant={type as WordType}>
                      {type}
                    </Badge>
                  ))}
                </div>
                {formData.irregular && (
                  <Badge variant="outline" className="text-xs">
                    irregular
                  </Badge>
                )}
                {formData.separable && (
                  <Badge variant="outline" className="text-xs">
                    separable
                  </Badge>
                )}
              </div>
            </div>
          )}

          {/* Submit */}
          <Button
            type="submit"
            disabled={!formData.text.trim() || selectedTypes.size === 0 || isPending}
            className="w-full"
          >
            {isPending ? "Adding Word..." : "Add Word"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
