import { useState } from "react"
import { Search, SquarePen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ChatItem } from "@/components/ChatItem"

const tabs = ["All", "Unread", "Groups"]

export function ChatList({
  chats,
  activeId,
  typingId,
  onOpen,
}) {
  const [query, setQuery] = useState("")
  const [tab, setTab] = useState("All")

  const shown = chats.filter((chat) => {
    const name = chat.name.toLowerCase()
    if (!name.includes(query.toLowerCase())) return false
    if (tab === "Unread") return chat.unread > 0
    if (tab === "Groups") return Boolean(chat.members)
    return true
  })

  return (
    <aside className="list">
      <header className="list-head">
        <h1 className="list-title">Chats</h1>
        <Button variant="ghost" className="icon-btn">
          <SquarePen />
        </Button>
      </header>
      <div className="search">
        <Search size={17} />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search"
        />
      </div>
      <nav className="tabs">
        {tabs.map((name) => (
          <button
            key={name}
            className={name === tab ? "tab active" : "tab"}
            onClick={() => setTab(name)}
          >
            {name}
          </button>
        ))}
      </nav>
      <div className="chats">
        {shown.map((chat) => (
          <ChatItem
            key={chat.id}
            chat={chat}
            active={chat.id === activeId}
            typing={chat.id === typingId}
            onOpen={() => onOpen(chat.id)}
          />
        ))}
        {shown.length === 0 && (
          <p className="empty">No chats match “{query}”</p>
        )}
      </div>
    </aside>
  )
}
