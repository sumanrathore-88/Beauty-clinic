export const generalItems = [
  {
    id: "general-1",
    title: "Inbox",
    count: 7,
  },
  {
    id: "general-2",
    title: "Draft",
    count: 0,
  },
];

export const channelItems = [
  {
    id: "channel-1",
    title: "Customer Support",
    count: 15,
  },
  {
    id: "channel-2",
    title: "Doctor Support",
    count: 3,
  },
  {
    id: "channel-3",
    title: "Internal Team",
    count: 25,
  },
  {
    id: "channel-4",
    title: "Appointment Reminders",
    count: 8,
  },
];

export const integrationItems = [
  {
    id: "integration-1",
    title: "Google Calendar",
  },
  {
    id: "integration-2",
    title: "Google Drive",
  },
  {
    id: "integration-3",
    title: "Zoom Meeting",
  },
];

export const conversationList = [
  {
    id: "MSG-001",
    name: "Victor Ramirez",
    avatar: "https://i.pravatar.cc/150?img=11",
    status: "Read",
    type: "Personal",
    time: "1:45 PM",
    unread: 5,
    preview:
      "Could you send me a copy of my invoice for the body contouring treatment?",
  },
  {
    id: "MSG-002",
    name: "Ethan Hughes",
    avatar: "https://i.pravatar.cc/150?img=12",
    status: "Pending",
    type: "Personal",
    time: "1:12 PM",
    unread: 0,
    preview:
      "When will my next payment be due for the tattoo removal sessions?",
  },
  {
    id: "MSG-003",
    name: "Grace Parker",
    avatar: "https://i.pravatar.cc/150?img=13",
    status: "Delivered",
    type: "Personal",
    time: "12:17 PM",
    unread: 0,
    preview:
      "Just keep the area clean and dry, and avoid strenuous activities for a week.",
    active: true,
  },
  {
    id: "MSG-004",
    name: "Stephen Hawk",
    avatar: "https://i.pravatar.cc/150?img=14",
    status: "Read",
    type: "Group",
    time: "10:56 AM",
    unread: 2,
    preview:
      "Thank you! Should I avoid direct sunlight after the surgery?",
  },
  {
    id: "MSG-005",
    name: "Sarah Miller",
    avatar: "https://i.pravatar.cc/150?img=15",
    status: "Delivered",
    type: "Personal",
    time: "10:15 AM",
    unread: 0,
    preview:
      "Can I reschedule my facial treatment for next week?",
  },
  {
    id: "MSG-006",
    name: "Claire Thompson",
    avatar: "https://i.pravatar.cc/150?img=16",
    status: "Read",
    type: "Personal",
    time: "9:45 AM",
    unread: 5,
    preview:
      "I'm experiencing some swelling after the lip filler procedure.",
  },
  {
    id: "MSG-007",
    name: "Emma Wilson",
    avatar: "https://i.pravatar.cc/150?img=17",
    status: "Pending",
    type: "Group",
    time: "9:00 AM",
    unread: 0,
    preview:
      "Is it possible to change my consultation time with Dr. Clark?",
  },
  {
    id: "MSG-008",
    name: "Hannah Lee",
    avatar: "https://i.pravatar.cc/150?img=18",
    status: "Read",
    type: "Personal",
    time: "8:04 AM",
    unread: 2,
    preview:
      "I have a question about the post-care instructions for my surgery.",
  },
];

export const initialChatMessages = [
  {
    id: "CHAT-001",
    sender: "Grace Parker",
    role: "patient",
    time: "12:05 PM",
    type: "received",
    text:
      "I have a question about the post-care instructions for my surgery. Could you clarify how often I should apply the ointment?",
  },
  {
    id: "CHAT-002",
    sender: "Customer Service",
    role: "support",
    time: "12:07 PM",
    type: "sent",
    text:
      "Hi Grace! I'm happy to help. You should apply the ointment twice a day, in the morning and before bedtime.",
  },
  {
    id: "CHAT-003",
    sender: "Grace Parker",
    role: "patient",
    time: "12:10 PM",
    type: "received",
    text:
      "Thank you! Should I avoid direct sunlight after the surgery?",
  },
  {
    id: "CHAT-004",
    sender: "Customer Service",
    role: "support",
    time: "12:12 PM",
    type: "sent",
    text:
      "Yes, it's best to avoid direct sunlight for at least two weeks to prevent irritation or scarring.",
  },
  {
    id: "CHAT-005",
    sender: "Grace Parker",
    role: "patient",
    time: "12:15 PM",
    type: "received",
    text:
      "Got it. Is there anything else I need to be cautious about?",
  },
  {
    id: "CHAT-006",
    sender: "Customer Service",
    role: "support",
    time: "12:17 PM",
    type: "sent",
    text:
      "Just keep the area clean and dry, avoid strenuous activities for one week, and contact us immediately if you notice unusual pain or swelling.",
  },
];