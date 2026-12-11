import { useEffect, useRef, useState, type FormEvent } from "react"
import "./App.css"
import { getBotReply, WELCOME_OPTIONS } from "./mockBot"

type Sender = "bot" | "user"

type ChatMessage = {
  id: number
  text: string
  sender: Sender
  options?: string[]
  showEmail?: boolean
}

function Message({ text, sender }: { text: string; sender: Sender }) {
  return <p className={`message ${sender}`}>{text}</p>
}

export default function App() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      text: "🤖 Olá! 👋 Como posso ajudar?",
      sender: "bot",
      options: WELCOME_OPTIONS,
    },
  ])
  const [input, setInput] = useState("")
  const bottomRef = useRef<HTMLDivElement>(null)

  // Sempre que as mensagens mudam, desce até ao fim
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  function sendMessage(text: string) {
    const clean = text.trim()
    if (clean === "") return // ignora mensagens vazias

    const reply = getBotReply(clean)

    setMessages([
      ...messages,
      { id: messages.length + 1, text: clean, sender: "user" },
      {
        id: messages.length + 2,
        text: `🤖 ${reply.text}`,
        sender: "bot",
        options: reply.options,
        showEmail: reply.showEmail,
      },
    ])
    setInput("")
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault() // impede a página de recarregar
    sendMessage(input)
  }

  return (
    <div className="chat-window">
      <header className="chat-header">🤖 Assistente</header>

      <div className="messages">
        {messages.map((msg, index) => {
          const isLast = index === messages.length - 1
          return (
            <div key={msg.id} className={`row ${msg.sender}`}>
              <Message text={msg.text} sender={msg.sender} />

              {/* Só a última mensagem mostra botões */}
              {isLast && msg.options && (
                <div className="options">
                  {msg.options.map((option) => (
                    <button
                      key={option}
                      className="option-btn"
                      onClick={() => sendMessage(option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}

              {isLast && msg.showEmail && (
                <a className="option-btn" href="mailto:suporte@empresa.com">
                  Enviar e-mail
                </a>
              )}
            </div>
          )
        })}
        <div ref={bottomRef} />
      </div>

      <form className="input-bar" onSubmit={handleSubmit}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escreva uma mensagem..."
        />
        <button type="submit">Enviar</button>
      </form>
    </div>
  )
}