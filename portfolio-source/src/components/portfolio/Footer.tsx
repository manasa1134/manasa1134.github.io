import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="relative border-t border-border">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-8 sm:px-8">
        <p className="text-sm text-muted-foreground">© 2026 Manasa Kannemoni</p>
        <Button asChild variant="glass" size="sm">
          <a href="#home">
            <ArrowUp />
            Back to top
          </a>
        </Button>
      </div>
    </footer>
  );
}