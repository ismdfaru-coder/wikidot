import { BookOpen } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function TypingIndicator() {
  return (
    <div className="flex gap-3 py-6 px-4" data-testid="typing-indicator">
      <Avatar className="w-8 h-8 flex-shrink-0">
        <AvatarFallback className="bg-primary/10">
          <BookOpen className="w-4 h-4 text-primary" />
        </AvatarFallback>
      </Avatar>
      <div className="flex items-center gap-1 px-4 py-3">
        <div className="w-2 h-2 rounded-full bg-muted-foreground/40 animate-pulse" style={{ animationDelay: '0ms' }} />
        <div className="w-2 h-2 rounded-full bg-muted-foreground/40 animate-pulse" style={{ animationDelay: '150ms' }} />
        <div className="w-2 h-2 rounded-full bg-muted-foreground/40 animate-pulse" style={{ animationDelay: '300ms' }} />
      </div>
    </div>
  );
}
