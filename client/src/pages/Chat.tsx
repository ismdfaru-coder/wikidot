import { useState, useEffect, useRef } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import ChatHeader from "@/components/ChatHeader";
import EmptyState from "@/components/EmptyState";
import MessageBubble from "@/components/MessageBubble";
import TypingIndicator from "@/components/TypingIndicator";
import ChatInput from "@/components/ChatInput";
import ChatFooter from "@/components/ChatFooter";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export default function Chat() {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const { data: messagesData = [] } = useQuery<Message[]>({
    queryKey: ["/api/messages"],
  });

  const messages = messagesData.map(msg => ({
    ...msg,
    timestamp: new Date(msg.timestamp)
  }));

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const saveMessageMutation = useMutation({
    mutationFn: async (message: { role: string; content: string }) => {
      const response = await apiRequest("POST", "/api/messages", message);
      return await response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/messages"] });
    },
    onError: (error) => {
      console.error("Failed to save message:", error);
      toast({
        title: "Failed to save message",
        description: "Your message couldn't be saved. Please try again.",
        variant: "destructive",
      });
    },
  });

  const searchMutation = useMutation({
    mutationFn: async (query: string) => {
      const response = await apiRequest("POST", "/api/search", { query });
      const data = await response.json();
      return data as { content: string };
    },
    onSuccess: async (data) => {
      await saveMessageMutation.mutateAsync({
        role: "assistant",
        content: data.content,
      });
    },
    onError: async () => {
      await saveMessageMutation.mutateAsync({
        role: "assistant",
        content: "I'm sorry, I encountered an error while searching Wikipedia. Please try again.",
      });
    },
  });

  const clearMessagesMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("DELETE", "/api/messages", undefined);
      return await response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/messages"] });
    },
  });

  const handleSendMessage = async (content: string) => {
    await saveMessageMutation.mutateAsync({
      role: "user",
      content,
    });
    
    searchMutation.mutate(content);
  };

  const handleNewChat = () => {
    clearMessagesMutation.mutate();
  };

  const handleSuggestionClick = (query: string) => {
    handleSendMessage(query);
  };

  const isLoading = searchMutation.isPending || saveMessageMutation.isPending;

  return (
    <div className="flex flex-col h-screen">
      <ChatHeader onNewChat={handleNewChat} />
      
      <main className="flex-1 overflow-y-auto pt-14 pb-32">
        <div className="max-w-3xl mx-auto">
          {messages.length === 0 ? (
            <EmptyState onSuggestionClick={handleSuggestionClick} />
          ) : (
            <>
              {messages.map((message) => (
                <MessageBubble
                  key={message.id}
                  role={message.role}
                  content={message.content}
                  timestamp={message.timestamp}
                />
              ))}
              {searchMutation.isPending && <TypingIndicator />}
              <div ref={messagesEndRef} />
            </>
          )}
        </div>
        {messages.length > 0 && <ChatFooter />}
      </main>

      <ChatInput onSend={handleSendMessage} disabled={isLoading} />
    </div>
  );
}
