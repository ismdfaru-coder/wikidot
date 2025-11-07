import { MessageSquarePlus } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ChatHeaderProps {
  onNewChat: () => void;
}

export default function ChatHeader({ onNewChat }: ChatHeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 h-14 border-b bg-background z-50">
      <div className="flex items-center justify-between h-full px-4 max-w-3xl mx-auto">
        <Button
          variant="ghost"
          size="sm"
          onClick={onNewChat}
          className="gap-2"
          data-testid="button-new-chat"
        >
          <MessageSquarePlus className="w-4 h-4" />
          <span>New chat</span>
        </Button>
        <h1 className="text-lg font-semibold">ChatEdu</h1>
        <div className="w-24" />
      </div>
    </header>
  );
}
