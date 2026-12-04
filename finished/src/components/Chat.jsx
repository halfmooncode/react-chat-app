import { useEffect, useRef } from "react"
import { EllipsisVertical, Phone, Video } from "lucide-react"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Message } from "@/components/Message"
import { Composer } from "@/components/Composer"

export function Chat({ chat, typing, onSend }) {
  const listRef = useRef(null)

  // Keep the newest message in view.
  useEffect(() => {
    const list = listRef.current
    list.scrollTo({
      top: list.scrollHeight,
      behavior: "smooth",
    })
  }, [chat.messages.length, typing])

  let status = chat.online ? "online" : "last seen today"
  if (chat.members) status = chat.members
  if (typing) status = "typing…"
  const statusClass = headClass(chat, typing)

  return (
    <section className="chat">
      <header className="chat-head">
        <Avatar>
          <AvatarImage src={chat.avatar} alt="" />
          <AvatarFallback>{chat.name[0]}</AvatarFallback>
        </Avatar>
        <div className="head-text">
          <div className="head-name">{chat.name}</div>
          <div className={statusClass}>{status}</div>
        </div>
        <Button variant="ghost" className="icon-btn">
          <Video />
        </Button>
        <Button variant="ghost" className="icon-btn">
          <Phone />
        </Button>
        <Button variant="ghost" className="icon-btn">
          <EllipsisVertical />
        </Button>
      </header>
      <div className="messages" ref={listRef}>
        <span className="day">Today</span>
        {chat.messages.map((message) => (
          <Message key={message.id} message={message} />
        ))}
        {typing && (
          <div className="row new">
            <div className="bubble typing-bubble">
              <i />
              <i />
              <i />
            </div>
          </div>
        )}
      </div>
      <Composer name={chat.name} onSend={onSend} />
    </section>
  )
}

function headClass(chat, typing) {
  if (typing) return "head-status typing"
  if (chat.online) return "head-status online"
  return "head-status"
}
