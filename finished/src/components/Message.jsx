import { Check, CheckCheck, Heart } from "lucide-react"

export function Message({ message }) {
  const mine = message.from === "me"
  let className = mine ? "row me" : "row"
  if (message.isNew) className += " new"
  const metaClass = message.read ? "meta read" : "meta"
  const tick = message.read ? <CheckCheck /> : <Check />

  return (
    <div className={className}>
      <p className="bubble">
        {message.name && (
          <span className="sender">{message.name}</span>
        )}
        {message.text}
        <span className={metaClass}>
          {message.time}
          {mine && tick}
        </span>
        {message.liked && (
          <span className="reaction">
            <Heart />
          </span>
        )}
      </p>
    </div>
  )
}
