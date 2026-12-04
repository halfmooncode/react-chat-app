import { useState } from "react"
import { ArrowUp, Mic, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Composer({ name, onSend }) {
  const [text, setText] = useState("")
  const ready = text.trim() !== ""

  function handleSubmit(event) {
    event.preventDefault()
    if (!ready) return
    onSend(text.trim())
    setText("")
  }

  return (
    <form className="composer" onSubmit={handleSubmit}>
      <Button
        type="button"
        variant="ghost"
        className="icon-btn"
      >
        <Plus />
      </Button>
      <Input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={`Message ${name}`}
      />
      <button
        type="submit"
        className={ready ? "send ready" : "send"}
        aria-label={ready ? "Send" : "Record voice message"}
      >
        <Mic className="mic" />
        <ArrowUp className="arrow" />
      </button>
    </form>
  )
}
