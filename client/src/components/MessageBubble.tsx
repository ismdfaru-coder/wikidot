import { BookOpen, User } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface MessageBubbleProps {
  role: "user" | "assistant";
  content: string;
  timestamp?: Date;
}

export default function MessageBubble({ role, content, timestamp }: MessageBubbleProps) {
  const isUser = role === "user";

  if (isUser) {
    return (
      <div className="flex justify-end gap-3 py-6 px-4" data-testid={`message-${role}`}>
        <div className="flex flex-col items-end max-w-2xl">
          <div className="px-4 py-3 rounded-2xl bg-primary text-primary-foreground">
            <p className="text-base leading-relaxed whitespace-pre-wrap">{content}</p>
          </div>
          {timestamp && (
            <span className="text-xs opacity-60 mt-1">
              {timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          )}
        </div>
        <Avatar className="w-8 h-8 flex-shrink-0">
          <AvatarFallback className="bg-muted">
            <User className="w-4 h-4" />
          </AvatarFallback>
        </Avatar>
      </div>
    );
  }

  return (
    <div className="flex gap-3 py-6 px-4" data-testid={`message-${role}`}>
      <Avatar className="w-8 h-8 flex-shrink-0">
        <AvatarFallback className="bg-primary/10">
          <BookOpen className="w-4 h-4 text-primary" />
        </AvatarFallback>
      </Avatar>
      <div className="flex-1 max-w-3xl">
        <div className="prose prose-sm max-w-none">
          <p className="text-base leading-relaxed whitespace-pre-wrap m-0">{content}</p>
        </div>
        {timestamp && (
          <span className="text-xs opacity-60 mt-1 block">
            {timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        )}
      </div>
    </div>
  );
}
