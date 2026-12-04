import { useState } from "react"
import { Rail } from "@/components/Rail"
import { ChatList } from "@/components/ChatList"
import { Chat } from "@/components/Chat"
import { initialChats, newMessage } from "@/data"
import "./App.css"

export default function App() {
  const [chats, setChats] = useState(initialChats)
  const [activeId, setActiveId] = useState("ana")
  const [typingId, setTypingId] = useState(null)
  const active = chats.find((chat) => chat.id === activeId)

  function openChat(id) {
    setActiveId(id)
    setChats((all) =>
      all.map((chat) =>
        chat.id === id ? { ...chat, unread: 0 } : chat
      )
    )
  }

  // Adds a message and moves that chat to the top.
  function addMessage(chatId, message) {
    setChats((all) => {
      const chat = all.find((c) => c.id === chatId)
      const messages = [...chat.messages, message]
      const others = all.filter((c) => c.id !== chatId)
      return [{ ...chat, messages }, ...others]
    })
  }

  function send(text) {
    const chat = active
    addMessage(chat.id, newMessage("me", text))
    setTypingId(chat.id)
    // No server here: we fake the reply after 2 seconds.
    setTimeout(() => {
      setTypingId(null)
      const { from, text, name } = chat.reply
      addMessage(chat.id, newMessage(from, text, name))
    }, 2000)
  }

  return (
    <main className="app">
      <Rail />
      <ChatList
        chats={chats}
        activeId={activeId}
        typingId={typingId}
        onOpen={openChat}
      />
      <Chat
        key={active.id}
        chat={active}
        typing={typingId === active.id}
        onSend={send}
      />
    </main>
  )
}
