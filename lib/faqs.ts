/** Kept outside the client FAQ component so server pages can also read them for structured data. */
export type FaqItem = { from: string; q: string; a: string[]; ago?: string };

/** Home page FAQs. */
export const DEFAULT_FAQS: FaqItem[] = [
  {
    from: "Emma Wilson",
    q: "What is Providius?",
    a: [
      "Providius is a ready-made AI customer support infrastructure.",
      "It connects your channels, answers customers with AI agents trained on your knowledge, and brings your team in when a human is needed.",
    ],
  },
  {
    from: "James Rodriguez",
    q: "Is this just another AI chatbot?",
    a: [
      "No.",
      "Providius goes beyond basic Automated chatbots.",
      " It understands context, uses your knowledge, and improves over time so conversations feel more natural and accurate.",
    ],
  },
  {
    from: "Sophia Chen",
    q: "Do I need technical skills to use it?",
    a: [
      "Not at all.",
      "You connect your channels, upload your documents or website, and your AI agent is ready. No code and no engineering team required.",
    ],
  },
  {
    from: "Andrew Thomas",
    q: "Is my customer’s data safe?",
    a: [
      "Yes.",
      "Conversations and knowledge are kept private to your workspace, and you stay in control of what your AI agents can access and share.",
    ],
  },
  {
    from: "Rukayat Ahmed",
    q: "How long does it take to set up?",
    a: [
      "Most teams are live in minutes.",
      "Add your knowledge, connect a channel like WhatsApp or web chat, and your AI agent starts answering customers right away.",
    ],
  },
  {
    from: "Daniel Okafor",
    q: "Which channels can I connect?",
    a: [
      "WhatsApp, web chat, Instagram, Telegram, Facebook and email, with voice notes supported across all channels.",
      "Everything lands in one omnichannel inbox, so your team sees the full conversation wherever it started.",
    ],
  },
  {
    from: "Lena Fischer",
    q: "What happens when the AI is unsure?",
    a: [
      "It escalates.",
      "The conversation is passed to the right person on your team with the full context, so the customer never has to repeat themselves.",
    ],
  },
];
