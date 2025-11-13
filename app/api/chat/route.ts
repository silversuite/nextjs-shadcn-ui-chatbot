import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json()

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Messages array is required" },
        { status: 400 }
      )
    }

    // Get the last user message
    const lastMessage = messages[messages.length - 1]
    const userMessage = lastMessage?.content || ""

    // Simple echo response for demo purposes
    // In a real implementation, you would integrate with an AI service like OpenAI, Anthropic, etc.
    let response = ""

    // Simple pattern matching for demo
    if (userMessage.toLowerCase().includes("hello") || userMessage.toLowerCase().includes("hi")) {
      response = "Hello! How can I help you today?"
    } else if (userMessage.toLowerCase().includes("help")) {
      response = "I'm here to help! You can ask me questions, and I'll do my best to assist you. What would you like to know?"
    } else if (userMessage.toLowerCase().includes("weather")) {
      response = "I don't have access to real-time weather data, but I'd be happy to help you with other questions!"
    } else if (userMessage.toLowerCase().includes("time")) {
      response = `The current time is approximately ${new Date().toLocaleTimeString()}. How else can I assist you?`
    } else {
      // Default response
      response = `I understand you said: "${userMessage}". This is a demo chatbot. To make it fully functional, you would need to integrate with an AI service like OpenAI's API, Anthropic's Claude API, or another LLM provider.\n\nFor now, I can help you with basic questions. What would you like to know?`
    }

    return NextResponse.json({ message: response })
  } catch (error) {
    console.error("Chat API error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

