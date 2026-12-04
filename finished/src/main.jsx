import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { TooltipProvider } from "@/components/ui/tooltip"
import App from "./App.jsx"
import "./index.css"

// On a phone the chat sits one screen to the right of the list: tapping a chat slides over to it.
const phone = window.matchMedia("(max-width: 640px)")
document.addEventListener("click", (event) => {
  if (!phone.matches || !event.target.closest(".item")) return
  const chat = document.querySelector(".chat")
  chat?.scrollIntoView({ behavior: "smooth", inline: "start" })
})

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <TooltipProvider>
      <App />
    </TooltipProvider>
  </StrictMode>
)
