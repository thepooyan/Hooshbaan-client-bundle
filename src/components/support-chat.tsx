import { MessageCircle, X, Send, Bot, User } from "lucide-solid"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { createEffect, createSignal } from "solid-js"

interface Message {
  id: string
  text: string
  sender: "user" | "bot"
  timestamp: Date
}

const QUICK_REPLIES = [
  "How do I get started?",
  "Pricing information",
  "Contact a human",
  "Report a bug",
]

const BOT_RESPONSES: Record<string, string> = {
  "how do i get started?":
    "Great question! You can get started by signing up for a free account. Once you're in, our onboarding guide will walk you through everything step by step.",
  "pricing information":
    "We offer three plans: Free, Pro ($19/mo), and Enterprise (custom pricing). Each plan includes a 14-day free trial. Would you like more details on any specific plan?",
  "contact a human":
    "I'll connect you with a support agent shortly. In the meantime, could you describe your issue so they have context when they join?",
  "report a bug":
    "Sorry to hear you're experiencing issues! Please describe the bug in detail — what you expected to happen and what actually happened. Our team will investigate right away.",
}

function getBotResponse(message: string): string {
  const lower = message.toLowerCase().trim()
  for (const [key, value] of Object.entries(BOT_RESPONSES)) {
    if (lower.includes(key) || key.includes(lower)) {
      return value
    }
  }
  return "Thanks for reaching out! I'm here to help. Could you tell me more about what you need assistance with?"
}

export function SupportChat() {
  const [isOpen, setIsOpen] = createSignal(false)
  const [messages, setMessages] = createSignal<Message[]>([
    {
      id: "welcome",
      text: "Hi there! How can we help you today?",
      sender: "bot",
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = createSignal("")
  const [isTyping, setIsTyping] = createSignal(false)

  let scrollRef!: HTMLDivElement 
  let inputRef!: HTMLInputElement 

  createEffect(() => {
    scrollRef.scrollTop = scrollRef.scrollHeight
    messages()
    isTyping()
  })

  createEffect(() => {
    if (isOpen()) {
      inputRef.focus()
    }
  })

  const sendMessage = (text: string) => {
    if (!text.trim()) return

    const userMessage: Message = {
      id: crypto.randomUUID(),
      text: text.trim(),
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    setTimeout(() => {
      const botMessage: Message = {
        id: crypto.randomUUID(),
        text: getBotResponse(text),
        sender: "bot",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, botMessage])
      setIsTyping(false)
    }, 1000 + Math.random() * 500)
  }

  const handleSubmit = (e: SubmitEvent) => {
    e.preventDefault()
    sendMessage(inputValue())
  }

  const formatTime = (date: Date) =>
    date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })

  return (
    <div class="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
      {/* Chat Panel */}
      <div
        class={cn(
          "origin-bottom-right transition-all duration-300 ease-in-out",
          isOpen()
            ? "scale-100 opacity-100"
            : "pointer-events-none scale-95 opacity-0"
        )}
      >
        <div class="flex h-[520px] w-[380px] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
          {/* Header */}
          <div class="flex items-center justify-between bg-primary px-5 py-4">
            <div class="flex items-center gap-3">
              <div class="flex h-9 w-9 items-center justify-center rounded-full bg-primary-foreground/20">
                <Bot class="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h3 class="text-sm font-semibold text-primary-foreground">
                  Support
                </h3>
                <p class="text-xs text-primary-foreground/70">
                  We typically reply in a few minutes
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              class="rounded-full p-1.5 text-primary-foreground/70 transition-colors hover:bg-primary-foreground/10 hover:text-primary-foreground"
              aria-label="Close chat"
            >
              <X class="h-5 w-5" />
            </button>
          </div>

          {/* Messages */}
          <div class="flex-1 px-4 py-4" ref={scrollRef}>
            <div class="flex flex-col gap-4">
              {messages().map((message) => (
                <div
                  class={cn(
                    "flex gap-2.5",
                    message.sender === "user"
                      ? "flex-row-reverse"
                      : "flex-row"
                  )}
                >
                  <Avatar class="h-7 w-7 shrink-0">
                    <AvatarFallback
                      class={cn(
                        "text-xs",
                        message.sender === "bot"
                          ? "bg-muted text-muted-foreground"
                          : "bg-primary text-primary-foreground"
                      )}
                    >
                      {message.sender === "bot" ? (
                        <Bot class="h-3.5 w-3.5" />
                      ) : (
                        <User class="h-3.5 w-3.5" />
                      )}
                    </AvatarFallback>
                  </Avatar>
                  <div
                    class={cn(
                      "max-w-[75%] space-y-1",
                      message.sender === "user" ? "items-end" : "items-start"
                    )}
                  >
                    <div
                      class={cn(
                        "rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                        message.sender === "user"
                          ? "rounded-br-md bg-primary text-primary-foreground"
                          : "rounded-bl-md bg-muted text-foreground"
                      )}
                    >
                      {message.text}
                    </div>
                    <p
                      class={cn(
                        "px-1 text-[10px] text-muted-foreground",
                        message.sender === "user" ? "text-right" : "text-left"
                      )}
                    >
                      {formatTime(message.timestamp)}
                    </p>
                  </div>
                </div>
              ))}

              {isTyping() && (
                <div class="flex gap-2.5">
                  <Avatar class="h-7 w-7 shrink-0">
                    <AvatarFallback class="bg-muted text-muted-foreground text-xs">
                      <Bot class="h-3.5 w-3.5" />
                    </AvatarFallback>
                  </Avatar>
                  <div class="rounded-2xl rounded-bl-md bg-muted px-4 py-3">
                    <div class="flex gap-1">
                      <span class="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:0ms]" />
                      <span class="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:150ms]" />
                      <span class="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:300ms]" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Replies */}
            {messages().length === 1 && !isTyping() && (
              <div class="mt-4 flex flex-wrap gap-2">
                {QUICK_REPLIES.map((reply) => (
                  <button
                    onClick={() => sendMessage(reply)}
                    class="rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input */}
          <div class="border-t border-border bg-card p-3">
            <form onSubmit={handleSubmit} class="flex items-center gap-2">
              <Input
                ref={inputRef}
                value={inputValue()}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type a message..."
                class="flex-1 rounded-full border-muted bg-muted text-sm text-foreground placeholder:text-muted-foreground focus-visible:ring-primary"
                disabled={isTyping()}
              />
              <Button
                type="submit"
                size="icon"
                class="h-9 w-9 shrink-0 rounded-full"
                disabled={!inputValue().trim() || isTyping()}
                aria-label="Send message"
              >
                <Send class="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        class={cn(
          "flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          isOpen() && "rotate-90"
        )}
        aria-label={isOpen() ? "Close support chat" : "Open support chat"}
      >
        <MessageCircle
          class={cn(
            "h-6 w-6 transition-all duration-300",
            isOpen() && "scale-0 opacity-0"
          )}
        />
        <X
          class={cn(
            "absolute h-6 w-6 transition-all duration-300",
            !isOpen() && "scale-0 opacity-0"
          )}
        />
      </button>
    </div>
  )
}

