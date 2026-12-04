import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

export function ChatItem({ chat, active, typing, onOpen }) {
  const last = chat.messages.at(-1)
  let preview = last.text
  if (last.from === "me") preview = `You: ${last.text}`
  else if (last.name) preview = `${last.name}: ${last.text}`

  if (typing) preview = "typing…"

  let className = "item"
  if (active) className += " active"
  if (chat.unread > 0) className += " unread"
  let previewClass = "item-preview"
  if (typing) previewClass += " typing"

  return (
    <button className={className} onClick={onOpen}>
      <div className="item-avatar">
        <Avatar>
          <AvatarImage src={chat.avatar} alt="" />
          <AvatarFallback>
            {initials(chat.name)}
          </AvatarFallback>
        </Avatar>
        {chat.online && <span className="dot" />}
      </div>
      <div>
        <div className="item-top">
          <span className="item-name">{chat.name}</span>
          <span className="item-time">{last.time}</span>
        </div>
        <div className="item-bottom">
          <span className={previewClass}>{preview}</span>
          {chat.unread > 0 && (
            <Badge className="badge">{chat.unread}</Badge>
          )}
        </div>
      </div>
    </button>
  )
}

function initials(name) {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
}
