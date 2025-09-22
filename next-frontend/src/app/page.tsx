import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">Dutch Dictionary</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore the Dutch language with our comprehensive dictionary. Learn words, their forms,
            and relationships in an interactive way.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-2xl font-bold">2,500+</CardTitle>
              <CardDescription>Words Available</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Comprehensive vocabulary covering everyday Dutch
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-2xl font-bold">6</CardTitle>
              <CardDescription>Word Types</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-1">
                <Badge variant="verb">Verbs</Badge>
                <Badge variant="noun">Nouns</Badge>
                <Badge variant="adjective">Adjectives</Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-2xl font-bold">Smart</CardTitle>
              <CardDescription>Learning Features</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Interactive tools for effective language learning
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-semibold">Get Started</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="min-w-40">
              Browse Words
            </Button>
            <Button variant="outline" size="lg" className="min-w-40">
              Add New Word
            </Button>
          </div>
        </div>

        {/* Feature Preview */}
        <Card>
          <CardHeader>
            <CardTitle>Coming Soon</CardTitle>
            <CardDescription>
              We&apos;re working on exciting new features to enhance your learning experience
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="font-semibold">🃏 Flashcards</h4>
                <p className="text-sm text-muted-foreground">
                  Practice vocabulary with interactive flashcards
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold">🎯 Progress Tracking</h4>
                <p className="text-sm text-muted-foreground">
                  Monitor your learning progress over time
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold">🔍 Advanced Search</h4>
                <p className="text-sm text-muted-foreground">
                  Find words by meaning, form, or relationship
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold">📱 Mobile App</h4>
                <p className="text-sm text-muted-foreground">
                  Learn on the go with our mobile application
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
