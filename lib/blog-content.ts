/**
 * Article bodies, keyed by the slug in lib/blog.ts.
 * Statements about ProvidiusTech are limited to what the rest of the site says.
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] };

export const CONTENT: Record<string, Block[]> = {
  "automate-customer-support-for-ecommerce": [
    {
      type: "p",
      text: "Every online store reaches the same point. Orders grow, and so do the messages: “Is this in stock?”, “How long does delivery take?”, “Can I return this?”. Answering each one by hand works for a while, then it starts eating the hours you need for running the business. Automation is how you keep up, but done badly it frustrates customers more than slow replies do. This guide walks through doing it well, one step at a time.",
    },
    { type: "h2", text: "Step 1: List the questions you answer every week" },
    {
      type: "p",
      text: "Before choosing any tool, look at your last few weeks of conversations across WhatsApp, Instagram, email and your website chat. Group the questions. For most stores, a small set of topics makes up the bulk of what customers ask:",
    },
    {
      type: "ul",
      items: [
        "Product questions: sizes, materials, availability, which option suits them",
        "Ordering guidance: how to order, payment options, what happens after checkout",
        "Delivery: timelines, shipping options, delivery areas and fees",
        "Returns, refunds and exchanges: eligibility, steps and timelines",
        "Order-related questions that need someone to look up a specific order",
      ],
    },
    {
      type: "p",
      text: "The first four are ideal for automation because the answer comes from information you already have. The last group may need your systems or your team, and that is fine. Knowing the split is what makes the rest of the setup easy.",
    },
    { type: "h2", text: "Step 2: Write down the knowledge your answers depend on" },
    {
      type: "p",
      text: "An AI agent can only be as accurate as the information it is given. Collect your product details, prices, delivery policy, return and refund policy, payment options and your most common FAQs in one place. Write them the way you would explain them to a new staff member: clear, specific and current. If your returns window is 7 days, say 7 days. Vague policies produce vague answers.",
    },
    { type: "h2", text: "Step 3: Connect the channels your customers actually use" },
    {
      type: "p",
      text: "Customers do not choose a channel based on what suits you. Some message on WhatsApp, some send an Instagram DM, others use your website chat or email. Automating one channel while the others pile up only moves the problem. Connect every channel you receive enquiries on, so the same knowledge and the same quality of answer applies everywhere.",
    },
    { type: "h2", text: "Step 4: Decide what the AI should not handle" },
    {
      type: "p",
      text: "Good automation has clear limits. Decide in advance which conversations go to a person: complaints, damaged or missing orders, refund disputes, anything involving a specific payment, and any customer who asks for a human. When those come in, the conversation should be handed over with its full history, so your team can pick it up without asking the customer to start again.",
    },
    { type: "h2", text: "Step 5: Test with real questions before going live" },
    {
      type: "p",
      text: "Take twenty real questions from your past conversations and ask them yourself. Check that every answer is correct, matches your policies and sounds like your brand. Where an answer is wrong, the fix is almost always in the knowledge: add the missing detail or clarify the policy, then test again.",
    },
    { type: "h2", text: "Step 6: Review conversations every week" },
    {
      type: "p",
      text: "Automation is not set-and-forget. Read a sample of conversations each week. Look for questions the AI could not answer, new products or policies that need adding, and patterns in what gets escalated. Small, regular updates keep answers accurate as your store changes.",
    },
    { type: "h2", text: "What good e-commerce automation looks like" },
    {
      type: "ul",
      items: [
        "Customers get an accurate answer straight away, on whichever channel they used",
        "Your team only sees the conversations that genuinely need them",
        "Nobody has to repeat themselves when a conversation is handed over",
        "Your answers stay consistent, whoever or whatever is replying",
      ],
    },
    {
      type: "p",
      text: "ProvidiusTech is built for exactly this. Your AI agents answer from the business knowledge you provide, across WhatsApp, web chat, Instagram, Telegram, Facebook and email, and every conversation lands in one omnichannel inbox. When the AI is unsure, the conversation is passed to the right person on your team with the full context. No code and no engineering team required.",
    },
  ],

  "slow-response-times-cost-sales": [
    {
      type: "p",
      text: "Most businesses don’t realise how much revenue they lose to slow replies. It is not always obvious. There is no notification that says “you just lost a customer because you replied too late”. But it happens every day.",
    },
    { type: "h2", text: "Why slow replies cost you sales" },
    {
      type: "p",
      text: "A customer who sends a message is usually close to a decision. They want to know if the item is available, how much delivery costs or whether it will arrive in time. While they wait, the intent fades. They open another store, ask a competitor the same question, or simply move on with their day. By the time you reply, the moment has passed.",
    },
    {
      type: "p",
      text: "The cost rarely shows up in your reports. You see the orders that came in, not the enquiries that went quiet. That is what makes slow response times so expensive: the losses are invisible.",
    },
    { type: "h2", text: "Signs your response time is hurting you" },
    {
      type: "ul",
      items: [
        "Customers send follow-ups like “hello?” or “are you there?”",
        "Many conversations end after your first reply, because it came too late",
        "Messages that arrive in the evening or at weekends wait until the next working day",
        "Your team spends the morning clearing yesterday’s backlog",
        "The same simple questions take up most of your team’s time",
      ],
    },
    { type: "h2", text: "Why it happens" },
    {
      type: "p",
      text: "Slow replies are rarely about effort. They come from how support is set up. Messages are spread across WhatsApp, Instagram, email and website chat, so someone has to check each app. Simple questions sit in the same queue as complex ones. And demand does not follow office hours: customers message when it suits them, not when your team is online.",
    },
    { type: "h2", text: "How to fix it" },
    {
      type: "ol",
      items: [
        "Bring every channel into one inbox, so no message is missed because it arrived in the app nobody was watching.",
        "Write down answers to your most common questions, so anyone can reply quickly and consistently.",
        "Let an AI agent answer routine questions instantly, at any hour, using your own business knowledge.",
        "Hand complex or sensitive conversations to your team with the full history, so they can resolve them without starting over.",
        "Review conversations regularly to spot new questions and keep answers up to date.",
      ],
    },
    { type: "h2", text: "Quick wins you can make this week" },
    {
      type: "ul",
      items: [
        "Pin your five most common answers somewhere your whole team can copy them",
        "Send a short acknowledgement when you cannot answer fully straight away",
        "Check every channel at fixed times, not only when someone remembers",
        "Put your delivery, returns and payment details on your website, and link to them in replies",
        "Note every question you could not answer quickly, and write the answer down for next time",
      ],
    },
    {
      type: "p",
      text: "None of these needs new software, and together they shorten the wait for most customers. The next step is making sure routine questions are answered even when nobody is available.",
    },
    { type: "h2", text: "Faster replies without a bigger team" },
    {
      type: "p",
      text: "The usual answer to slow support is hiring more people. That works, but it is costly, and it still leaves gaps outside working hours. Answering routine questions automatically frees your team to focus on the conversations that need judgement, and customers get an answer while they are still ready to buy.",
    },
    {
      type: "p",
      text: "That is what ProvidiusTech does: AI-powered customer support agents that handle everyday conversations across WhatsApp, web chat, Instagram, Telegram, Facebook and email, so you can serve more customers without constantly expanding your support team.",
    },
  ],

  "whatsapp-customer-support-for-small-businesses": [
    {
      type: "p",
      text: "For many small businesses, WhatsApp is already the main support channel. Customers save your number, send a message when they have a question and expect a quick, friendly reply. That convenience is a big advantage. It also becomes hard to manage once the messages start to add up.",
    },
    { type: "h2", text: "Why WhatsApp works so well for support" },
    {
      type: "ul",
      items: [
        "Customers already use it every day, so there is nothing new to learn",
        "Conversations feel personal and direct",
        "Customers can send photos, voice notes and documents to explain their problem",
        "The full history sits in one thread, so context is easy to see",
      ],
    },
    { type: "h2", text: "Where it starts to break down" },
    {
      type: "p",
      text: "The trouble usually starts when one phone holds every conversation. Only one person can reply, messages get buried under new ones, and nobody can see what has already been answered. If that person is busy, off sick or asleep, customers wait. And the same questions about prices, delivery and opening hours get typed out again and again.",
    },
    { type: "h2", text: "Practical tips for better WhatsApp support" },
    {
      type: "ol",
      items: [
        "Use a dedicated business number, separate from anyone’s personal chats.",
        "Write clear answers to your most common questions once, and keep them up to date.",
        "Set expectations: tell customers how and when they will get a reply.",
        "Make sure more than one person can see and answer conversations.",
        "Handle voice notes properly. Many customers prefer them to typing.",
        "Decide which issues always go to a person, such as complaints, payment problems and refunds.",
        "Keep WhatsApp connected to your other channels, so you are not running separate support desks.",
      ],
    },
    { type: "h2", text: "What to include in your ready answers" },
    {
      type: "p",
      text: "Whether a person or an AI is replying, good WhatsApp support depends on having clear answers ready. Start with the questions customers ask before they buy, then the ones they ask after:",
    },
    {
      type: "ul",
      items: [
        "Prices, packages and what is included",
        "Availability, stock and lead times",
        "How to order or book, and how to pay",
        "Delivery areas, fees and timelines",
        "Opening hours and how quickly you reply",
        "Your returns, refunds and cancellation policy",
        "What to do if something goes wrong, and who to contact",
      ],
    },
    {
      type: "p",
      text: "Keep each answer short enough to read on a phone screen. Customers on WhatsApp expect a conversation, not a policy document. Link to a page or send a document when the detail is long, and lead with the one sentence that answers the question.",
    },
    { type: "h2", text: "Common mistakes to avoid" },
    {
      type: "ul",
      items: [
        "Leaving messages unread overnight with no acknowledgement",
        "Replying from different personal phones, so no one has the full history",
        "Sending long blocks of text when a short, direct answer would do",
        "Asking customers to repeat details they already shared earlier in the chat",
        "Treating every message the same, instead of prioritising complaints and urgent issues",
      ],
    },
    { type: "h2", text: "When to bring in AI" },
    {
      type: "p",
      text: "If you notice the same questions every day, replies that wait overnight, or a single person acting as the bottleneck, it is time to let an AI agent take the routine work. A good AI agent answers from your own business information, replies at any hour and hands anything complex to your team with the conversation history attached.",
    },
    {
      type: "p",
      text: "With ProvidiusTech, you connect WhatsApp, add your business knowledge and your AI agent starts answering customers. Voice notes are supported, and WhatsApp sits alongside web chat, Instagram, Telegram, Facebook and email in one omnichannel inbox, so your team sees every conversation wherever it started.",
    },
  ],

  "when-ai-should-hand-over-to-a-human": [
    {
      type: "p",
      text: "AI agents are very good at routine customer questions: prices, policies, delivery times, how-to steps. But some conversations need a person. Getting this boundary right is what separates AI support customers appreciate from AI support they try to escape.",
    },
    { type: "h2", text: "Conversations that should go to a person" },
    {
      type: "ul",
      items: [
        "The customer asks for a human. Always respect this.",
        "Complaints and frustrated customers who need empathy and judgement",
        "Refunds, disputes and anything that needs a decision outside your written policy",
        "Payment problems, suspected fraud or suspicious activity",
        "Questions about a specific order or account that need investigation",
        "Anything the AI cannot answer confidently from your business knowledge",
      ],
    },
    { type: "h2", text: "Signals that a handover is needed" },
    {
      type: "p",
      text: "Beyond the topic itself, watch for patterns in the conversation: the customer repeating the same question, the AI giving answers that do not resolve the issue, rising frustration, or a request that falls outside the information the AI was given. These are all moments to stop trying and bring someone in.",
    },
    { type: "h2", text: "What a good handover looks like" },
    {
      type: "ol",
      items: [
        "The customer is told clearly that a person will take over.",
        "The conversation goes to the right person or team, not a general queue.",
        "Your team receives the full conversation history and context.",
        "The customer never has to repeat their problem.",
        "Once resolved, any missing information is added to the AI’s knowledge, so the next customer gets an answer straight away.",
      ],
    },
    { type: "h2", text: "Escalation rules differ by industry" },
    {
      type: "p",
      text: "There is no single list that fits every business. What needs a person depends on what is at stake for your customers. A few examples:",
    },
    {
      type: "ul",
      items: [
        "E-commerce: damaged, missing or wrong items, refund disputes and order-specific investigations",
        "Financial services: suspected fraud, suspicious activity, unresolved transactions and sensitive complaints",
        "Delivery and logistics: delayed, missed or unsuccessful deliveries that need someone to check what happened",
        "Service businesses: complex consultations, custom quotes and anything that needs a professional’s judgement",
      ],
    },
    {
      type: "p",
      text: "Write your own list in plain language and review it after the first few weeks. You will quickly see which handovers were needed and which questions the AI could have answered with better information.",
    },
    { type: "h2", text: "What to tell the customer during a handover" },
    {
      type: "p",
      text: "Customers mind waiting less when they know what is happening. A good handover message says three things: that a person is taking over, roughly when they can expect a reply, and that they will not need to explain again. For example: “I’m passing this to our support team now. They can see our conversation, so you won’t need to repeat anything, and they’ll reply here shortly.”",
    },
    { type: "h2", text: "The mistake to avoid" },
    {
      type: "p",
      text: "The most common failure is an AI that keeps trying when it should step aside, looping through unhelpful answers while the customer grows more frustrated. The opposite mistake is escalating everything, which defeats the purpose. The aim is simple: the AI handles what it can answer accurately, and your team handles the rest.",
    },
    { type: "h2", text: "How ProvidiusTech handles it" },
    {
      type: "p",
      text: "When a ProvidiusTech AI agent is unsure, it escalates. The conversation is passed to the right person on your team with the full context, so the customer never has to repeat themselves. Your team stays in control of what the AI can access and share, and every conversation, automated or human, sits in the same omnichannel inbox.",
    },
  ],

  "one-inbox-for-every-customer-channel": [
    {
      type: "p",
      text: "Customers reach businesses wherever is easiest for them: WhatsApp, Instagram, Facebook, Telegram, email, the chat on your website. That is good for customers. For the team answering them, it often means switching between half a dozen apps and hoping nothing slips through.",
    },
    { type: "h2", text: "The problem with scattered channels" },
    {
      type: "ul",
      items: [
        "Messages are missed because they arrived in the app nobody was checking",
        "Two people reply to the same customer, or nobody does",
        "A customer who emails after a WhatsApp chat has to explain everything again",
        "Answers vary depending on which channel and which person replied",
        "There is no clear view of how much support work there actually is",
      ],
    },
    { type: "h2", text: "What an omnichannel inbox changes" },
    {
      type: "p",
      text: "An omnichannel inbox brings every channel into one place. Each conversation appears in a single list, whatever channel it started on. Your team works from one view, sees the full history and can tell at a glance what is waiting, what is being handled and what is done.",
    },
    { type: "h2", text: "The benefits for your business" },
    {
      type: "ol",
      items: [
        "Faster replies, because nothing waits in an unchecked app",
        "Consistent answers, because everyone works from the same knowledge",
        "Full context on every conversation, so customers never repeat themselves",
        "Easier teamwork, with clear ownership of each conversation",
        "Better visibility of support volume and common questions",
      ],
    },
    { type: "h2", text: "How to move to one inbox" },
    {
      type: "ol",
      items: [
        "List every place customers contact you today, including personal phones and old email addresses.",
        "Connect each of those channels to a single shared inbox.",
        "Agree who owns which conversations, and how they are marked as resolved.",
        "Write down your most common answers, so replies are consistent on every channel.",
        "Tell customers where to reach you, and keep the channels they already use open.",
        "After the first month, look at where conversations come from and what they are about.",
      ],
    },
    { type: "h2", text: "What to look for in an omnichannel inbox" },
    {
      type: "ul",
      items: [
        "Support for the channels your customers actually use, not just email",
        "The full conversation history in one thread, wherever it started",
        "Voice notes, images and attachments shown properly",
        "A clear way to hand a conversation to the right person",
        "Visibility of what is waiting, what is in progress and what is done",
      ],
    },
    { type: "h2", text: "Where AI fits in" },
    {
      type: "p",
      text: "Once every conversation is in one place, AI becomes much more useful. An AI agent can answer routine questions on every channel at once, using the same business knowledge, while your team focuses on the conversations that need a person. When a handover is needed, it happens inside the same inbox, with the history attached.",
    },
    {
      type: "p",
      text: "ProvidiusTech connects WhatsApp, web chat, Instagram, Telegram, Facebook and email, with voice notes supported across all channels. Everything lands in one omnichannel inbox, so your team sees the full conversation wherever it started.",
    },
  ],
};

/** Reading time at about 200 words a minute, rounded up. */
export function readMinutes(blocks: Block[]): number {
  const words = blocks
    .flatMap((b) => (b.type === "ul" || b.type === "ol" ? b.items : [b.text]))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}
