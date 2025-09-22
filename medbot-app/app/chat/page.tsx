"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"
import { Loader2 } from "lucide-react"

interface Message {
  id: string
  content: string
  role: "user" | "assistant"
  timestamp: Date
}

const suggestedPrompts = [
  "Explain my symptoms",
  "What tests are common for chest pain?",
  "Medication safety tips",
  "How to manage stress?",
  "Signs of dehydration",
  "When to see a doctor?",
]

const quickPrompts = [
  "I have a headache and feel nauseous",
  "What should I do for a minor cut?",
  "How can I improve my sleep quality?",
  "I'm feeling anxious lately",
  "What are the symptoms of dehydration?",
  "How often should I exercise?",
]

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content:
        "Hello! I'm MedBot, your medical assistant. I can help with symptom checking, health questions, and medication info. How can I assist you today?",
      role: "assistant",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const topRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const { toast } = useToast()

  // Scroll to bottom when messages change
  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  useEffect(() => { scrollToBottom() }, [messages])

  // Send message to backend
  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: input.trim(),
      role: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)
    setIsTyping(true)

    try {
      const response = await fetch("http://127.0.0.1:8000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage.content }),
      })

      if (!response.ok) throw new Error("Backend error")
      const data = await response.json()

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: data.reply || "Sorry, I could not process that.",
        role: "assistant",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Connection Error",
        description: "Unable to connect to backend. Please try again.",
      })
    } finally {
      setIsLoading(false)
      setIsTyping(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleQuickPrompt = (prompt: string) => { if (!isLoading) { setInput(prompt); textareaRef.current?.focus() } }
  const handleSuggestedPrompt = (prompt: string) => { if (!isLoading) { setInput(prompt); textareaRef.current?.focus() } }

  // Reset chat
  const handleStartOver = () => {
    setMessages([{
      id: "1",
      content:
        "Hello! I'm MedBot, your medical assistant. I can help with symptom checking, health questions, and medication info. How can I assist you today?",
      role: "assistant",
      timestamp: new Date(),
    }])
    setInput("")
    topRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div className="flex flex-col h-screen">
      {/* Chat Content */}
      <div className="flex-1 overflow-hidden px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6 h-full">
          {/* Messages Pane */}
          <div className="flex-1 flex flex-col">
            <Card className="flex-1 flex flex-col">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl flex items-center justify-between">
                  Chat with MedBot
                  <Button size="sm" variant="outline" onClick={handleStartOver}>Start Over</Button>
                </CardTitle>
                <div className="flex flex-wrap gap-2 mt-4">
                  {suggestedPrompts.map((prompt, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      className="text-xs h-7 px-3 bg-transparent hover:bg-muted"
                      onClick={() => handleSuggestedPrompt(prompt)}
                      disabled={isLoading}
                    >
                      {prompt}
                    </Button>
                  ))}
                </div>
              </CardHeader>

              <CardContent className="flex-1 flex flex-col p-0 overflow-hidden relative">
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  <div ref={topRef} /> {/* Top of chat for scrolling */}
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={cn("flex items-start gap-3", message.role === "user" ? "justify-end" : "justify-start")}
                    >
                      {message.role === "assistant" && (
                        <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold flex-shrink-0 mt-1">M</div>
                      )}
                      <div className={cn("max-w-[80%] rounded-lg px-4 py-3", message.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>
                        <p className="text-sm leading-relaxed">{message.content}</p>
                        <p className="text-xs opacity-70 mt-2 flex items-center gap-1">
                          {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        </p>
                      </div>
                      {message.role === "user" && (
                        <div className="w-8 h-8 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-sm font-semibold flex-shrink-0 mt-1">U</div>
                      )}
                    </div>
                  ))}

                  {isTyping && (
                    <div className="flex items-start gap-3 justify-start">
                      <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold flex-shrink-0 mt-1">M</div>
                      <div className="bg-muted text-muted-foreground rounded-lg px-4 py-3">
                        <div className="flex items-center space-x-1">
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-current rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                            <div className="w-2 h-2 bg-current rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                            <div className="w-2 h-2 bg-current rounded-full animate-bounce"></div>
                          </div>
                          <span className="text-xs ml-2">MedBot is typing...</span>
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Back to Top Button */}
                <Button
                  size="sm"
                  variant="outline"
                  className="absolute bottom-20 right-4"
                  onClick={() => topRef.current?.scrollIntoView({ behavior: "smooth" })}
                >
                  ↑ Go to Top
                </Button>

                {/* Input Area */}
                <div className="border-t border-border p-4 flex items-center gap-2">
                  <Textarea
                    ref={textareaRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Describe your symptoms or ask a health question..."
                    className="flex-1 min-h-[60px] resize-none"
                    disabled={isLoading}
                  />
                  <Button onClick={handleSend} disabled={!input.trim() || isLoading} size="lg" className="px-6">
                    {isLoading ? <>
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />Sending
                    </> : "Send"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Side Panel */}
          <div className="lg:w-80 flex flex-col gap-6">
            <Card>
              <CardHeader><CardTitle className="text-lg">Quick Prompts</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {quickPrompts.map((prompt, index) => (
                  <Button key={index} variant="outline" className="w-full text-left justify-start h-auto p-3 text-sm leading-relaxed bg-transparent"
                    onClick={() => handleQuickPrompt(prompt)}
                    disabled={isLoading}>{prompt}</Button>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border p-2 text-center text-xs bg-white flex-shrink-0">
        © 2025 MedBot. All rights reserved.
      </footer>
    </div>
  )
}
