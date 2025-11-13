"use client"

import { ReactNode } from "react"

interface MarkdownProps {
  content: string
}

export function Markdown({ content }: MarkdownProps) {
  // Simple markdown-like rendering
  const renderContent = (text: string): ReactNode => {
    const lines = text.split("\n")
    const elements: ReactNode[] = []
    let currentParagraph: string[] = []
    let inCodeBlock = false
    let codeBlockContent: string[] = []
    let codeBlockLanguage = ""

    lines.forEach((line, index) => {
      // Code blocks
      if (line.startsWith("```")) {
        if (inCodeBlock) {
          // End code block
          elements.push(
            <pre
              key={`code-${index}`}
              className="overflow-x-auto rounded-lg bg-muted p-4 my-4"
            >
              <code className="text-sm">{codeBlockContent.join("\n")}</code>
            </pre>
          )
          codeBlockContent = []
          inCodeBlock = false
        } else {
          // Start code block
          if (currentParagraph.length > 0) {
            elements.push(
              <p key={`p-${index}`} className="mb-4">
                {currentParagraph.join("\n")}
              </p>
            )
            currentParagraph = []
          }
          codeBlockLanguage = line.substring(3).trim()
          inCodeBlock = true
        }
        return
      }

      if (inCodeBlock) {
        codeBlockContent.push(line)
        return
      }

      // Headers
      if (line.startsWith("### ")) {
        if (currentParagraph.length > 0) {
          elements.push(
            <p key={`p-${index}`} className="mb-4">
              {currentParagraph.join("\n")}
            </p>
          )
          currentParagraph = []
        }
        elements.push(
          <h3 key={`h3-${index}`} className="text-lg font-semibold mb-2 mt-4">
            {line.substring(4)}
          </h3>
        )
        return
      }

      if (line.startsWith("## ")) {
        if (currentParagraph.length > 0) {
          elements.push(
            <p key={`p-${index}`} className="mb-4">
              {currentParagraph.join("\n")}
            </p>
          )
          currentParagraph = []
        }
        elements.push(
          <h2 key={`h2-${index}`} className="text-xl font-semibold mb-2 mt-4">
            {line.substring(3)}
          </h2>
        )
        return
      }

      if (line.startsWith("# ")) {
        if (currentParagraph.length > 0) {
          elements.push(
            <p key={`p-${index}`} className="mb-4">
              {currentParagraph.join("\n")}
            </p>
          )
          currentParagraph = []
        }
        elements.push(
          <h1 key={`h1-${index}`} className="text-2xl font-bold mb-2 mt-4">
            {line.substring(2)}
          </h1>
        )
        return
      }

      // Lists
      if (line.startsWith("- ") || line.startsWith("* ")) {
        if (currentParagraph.length > 0) {
          elements.push(
            <p key={`p-${index}`} className="mb-4">
              {currentParagraph.join("\n")}
            </p>
          )
          currentParagraph = []
        }
        elements.push(
          <ul key={`ul-${index}`} className="list-disc ml-6 mb-4">
            <li>{line.substring(2)}</li>
          </ul>
        )
        return
      }

      // Empty line
      if (line.trim() === "") {
        if (currentParagraph.length > 0) {
          elements.push(
            <p key={`p-${index}`} className="mb-4">
              {currentParagraph.join("\n")}
            </p>
          )
          currentParagraph = []
        }
        return
      }

      currentParagraph.push(line)
    })

    // Handle remaining content
    if (inCodeBlock && codeBlockContent.length > 0) {
      elements.push(
        <pre key="code-final" className="overflow-x-auto rounded-lg bg-muted p-4 my-4">
          <code className="text-sm">{codeBlockContent.join("\n")}</code>
        </pre>
      )
    }

    if (currentParagraph.length > 0) {
      elements.push(
        <p key="p-final" className="mb-4">
          {currentParagraph.join("\n")}
        </p>
      )
    }

    return elements.length > 0 ? elements : <p>{text}</p>
  }

  return <div>{renderContent(content)}</div>
}

