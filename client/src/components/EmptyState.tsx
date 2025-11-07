import { BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  onSuggestionClick: (query: string) => void;
}

const suggestions = [
  "Tell me about the Solar System",
  "What is artificial intelligence?",
  "Explain quantum mechanics",
  "History of the Internet",
];

export default function EmptyState({ onSuggestionClick }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
      <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
        <BookOpen className="w-8 h-8 text-primary" />
      </div>
      <h2 className="text-2xl font-semibold mb-2 text-center">
        What can I help with?
      </h2>
      <p className="text-base text-muted-foreground mb-8 text-center">
        Ask me anything about Wikipedia
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-2xl">
        {suggestions.map((suggestion, index) => (
          <Button
            key={index}
            variant="outline"
            className="px-4 py-2.5 h-auto text-sm justify-start hover-elevate"
            onClick={() => onSuggestionClick(suggestion)}
            data-testid={`button-suggestion-${index}`}
          >
            {suggestion}
          </Button>
        ))}
      </div>
    </div>
  );
}
