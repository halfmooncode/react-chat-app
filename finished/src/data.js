// Sam's chats. Each chat keeps its own messages.
export const initialChats = [
  {
    id: "ana",
    name: "Ana",
    avatar: "/avatars/ana.svg",
    online: true,
    unread: 0,
    reply: {
      from: "ana",
      text: "Done! Table for two at 8",
    },
    messages: [
      {
        id: 1,
        from: "ana",
        time: "6:02 PM",
        text: "Hey! Still on for dinner tonight?",
      },
      {
        id: 2,
        from: "me",
        time: "6:05 PM",
        text: "Yes! The new Italian place?",
        read: true,
        liked: true,
      },
      {
        id: 3,
        from: "ana",
        time: "6:06 PM",
        text: "That one. 8 o'clock?",
      },
      {
        id: 4,
        from: "ana",
        time: "6:06 PM",
        text: "I can book a table",
      },
    ],
  },
  {
    id: "hike",
    name: "Saturday hike",
    avatar: "/avatars/hike.svg",
    members: "Ana, Leo, Mia",
    unread: 4,
    reply: {
      from: "leo",
      name: "Leo",
      text: "Count me in",
    },
    messages: [
      {
        id: 1,
        from: "leo",
        name: "Leo",
        time: "4:40 PM",
        text: "Forecast says sunny all day",
      },
      {
        id: 2,
        from: "me",
        time: "4:52 PM",
        text: "Then we start at 7, before the heat",
        read: true,
      },
      {
        id: 3,
        from: "mia",
        name: "Mia",
        time: "5:31 PM",
        text: "I'll bring the snacks",
      },
    ],
  },
  {
    id: "mom",
    name: "Mom",
    avatar: "/avatars/mom.svg",
    unread: 1,
    reply: {
      from: "mom",
      text: "Good. Call me this weekend!",
    },
    messages: [
      {
        id: 1,
        from: "mom",
        time: "3:15 PM",
        text: "Did you eat lunch today?",
      },
    ],
  },
  {
    id: "leo",
    name: "Leo",
    avatar: "/avatars/leo.svg",
    online: true,
    unread: 0,
    reply: {
      from: "leo",
      text: "Next trip is on me",
    },
    messages: [
      {
        id: 1,
        from: "leo",
        time: "1:12 PM",
        text: "Sent you the photos from the trip",
      },
      {
        id: 2,
        from: "me",
        time: "1:20 PM",
        text: "These are amazing",
        read: true,
      },
    ],
  },
  {
    id: "mia",
    name: "Mia",
    avatar: "/avatars/mia.svg",
    unread: 0,
    reply: {
      from: "mia",
      text: "Obviously. I'll get tickets",
    },
    messages: [
      {
        id: 1,
        from: "mia",
        time: "11:40 AM",
        text: "Did you see the new trailer?",
      },
      {
        id: 2,
        from: "me",
        time: "11:48 AM",
        text: "Yes!! Opening night?",
        read: true,
      },
    ],
  },
  {
    id: "dentist",
    name: "Dr. Lima's office",
    unread: 0,
    reply: {
      from: "dentist",
      text: "See you Monday!",
    },
    messages: [
      {
        id: 1,
        from: "dentist",
        time: "9:00 AM",
        text: "Reminder: cleaning on Monday at 10",
      },
    ],
  },
]

// New messages get the next number as their id.
let nextId = 100

// A message sent right now, by `from`.
export function newMessage(from, text, name) {
  const time = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  })
  const id = nextId++
  return { id, from, name, text, time, isNew: true }
}
