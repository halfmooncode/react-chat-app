import {
  Archive,
  MessageCircle,
  Phone,
  Settings,
  Users,
} from "lucide-react"
import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

// The app's left rail. Only Chats is built in this project.
export function Rail() {
  return (
    <nav className="rail">
      <div className="rail-logo">
        <MessageCircle size={22} fill="currentColor" />
      </div>
      <Button variant="ghost" className="rail-btn active">
        <MessageCircle />
      </Button>
      <Button variant="ghost" className="rail-btn">
        <Phone />
      </Button>
      <Button variant="ghost" className="rail-btn">
        <Users />
      </Button>
      <Button variant="ghost" className="rail-btn">
        <Archive />
      </Button>
      <div className="rail-spacer" />
      <Button variant="ghost" className="rail-btn">
        <Settings />
      </Button>
      <Avatar className="rail-me">
        <AvatarImage src="/avatars/sam.svg" alt="Sam" />
      </Avatar>
    </nav>
  )
}
