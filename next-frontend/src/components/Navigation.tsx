import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function Navigation() {
  return (
    <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center space-x-8">
            <Link href="/" className="text-xl font-bold text-orange-500">
              Dutch Dictionary
            </Link>
            <div className="hidden md:flex items-center space-x-6">
              <Link
                href="/words"
                className="text-sm font-medium text-foreground/60 hover:text-foreground transition-colors"
              >
                Browse Words
              </Link>
              <Link
                href="/search"
                className="text-sm font-medium text-foreground/60 hover:text-foreground transition-colors"
              >
                Search
              </Link>
              <Link
                href="/add"
                className="text-sm font-medium text-foreground/60 hover:text-foreground transition-colors"
              >
                Add Word
              </Link>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm">
              Theme
            </Button>
            <Button size="sm">Sign In</Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
