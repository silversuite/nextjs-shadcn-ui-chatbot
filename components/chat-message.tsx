"use client"

import { cn } from "@/lib/utils"
import { Bot, User } from "lucide-react"
import { Markdown } from "./markdown"

interface ChatMessageProps {
  role: "user" | "assistant"
  content: string
}

export function ChatMessage({ role, content }: ChatMessageProps) {
  const isUser = role === "user"

  return (
    <div
      className={cn(
        "group w-full",
        isUser ? "bg-background" : "bg-muted/30"
      )}
    >
      <div className="mx-auto flex max-w-3xl gap-4 p-4 md:gap-6 md:p-6">
        <div
          className={cn(
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
            isUser
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground"
          )}
        >
          {isUser ? (
            <User className="h-4 w-4" />
          ) : (
            <Bot className="h-4 w-4" />
          )}
        </div>
        <div className="flex-1 space-y-2 overflow-hidden">
          <div className="prose prose-sm dark:prose-invert max-w-none">
            {isUser ? (
              <p className="whitespace-pre-wrap">{content}</p>
            ) : (
              <Markdown content={content} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

