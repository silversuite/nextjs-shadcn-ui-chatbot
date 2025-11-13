"use client"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Plus, MessageSquare } from "lucide-react"
import { cn } from "@/lib/utils"

interface ChatSidebarProps {
  chats: Array<{ id: string; title: string }>
  currentChatId?: string
  onNewChat: () => void
  onSelectChat: (id: string) => void
}

export function ChatSidebar({
  chats,
  currentChatId,
  onNewChat,
  onSelectChat,
}: ChatSidebarProps) {
  return (
    <div className="flex h-full w-64 flex-col border-r bg-muted/40">
      <div className="p-4">
        <Button
          onClick={onNewChat}
          className="w-full justify-start gap-2"
          variant="outline"
        >
          <Plus className="h-4 w-4" />
          New Chat
        </Button>
      </div>
      <Separator />
      <div className="flex-1 overflow-auto p-2">
        <div className="space-y-1">
          {chats.map((chat) => (
            <button
              key={chat.id}
              onClick={() => onSelectChat(chat.id)}
              className={cn(
                "w-full rounded-md px-3 py-2 text-left text-sm transition-colors hover:bg-accent",
                currentChatId === chat.id && "bg-accent"
              )}
            >
              <div className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-muted-foreground" />
                <span className="truncate">{chat.title}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

