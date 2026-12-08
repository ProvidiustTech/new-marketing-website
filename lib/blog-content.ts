/**
 * Article bodies, keyed by the slug in lib/blog.ts.
 * Statements about Providiustech are limited to what the rest of the site says.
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
      text: "Providiustech is built for exactly this. Your AI agents answer from the business knowledge you provide, across WhatsApp, web chat, Instagram, Telegram, Facebook and email, and every conversation lands in one omnichannel inbox. When the AI is unsure, the conversation is passed to the right person on your team with the full context. No code and no engineering team required.",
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
      text: "That is what Providiustech does: AI-powered customer support agents that handle everyday conversations across WhatsApp, web chat, Instagram, Telegram, Facebook and email, so you can serve more customers without constantly expanding your support team.",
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
      text: "With Providiustech, you connect WhatsApp, add your business knowledge and your AI agent starts answering customers. Voice notes are supported, and WhatsApp sits alongside web chat, Instagram, Telegram, Facebook and email in one omnichannel inbox, so your team sees every conversation wherever it started.",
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
    { type: "h2", text: "How Providiustech handles it" },
    {
      type: "p",
      text: "When a Providiustech AI agent is unsure, it escalates. The conversation is passed to the right person on your team with the full context, so the customer never has to repeat themselves. Your team stays in control of what the AI can access and share, and every conversation, automated or human, sits in the same omnichannel inbox.",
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
      text: "Providiustech connects WhatsApp, web chat, Instagram, Telegram, Facebook and email, with voice notes supported across all channels. Everything lands in one omnichannel inbox, so your team sees the full conversation wherever it started.",
    },
  ],

  "ai-agent-vs-chatbot": [
    {
      type: "p",
      text: "Most people have met a frustrating chatbot. You ask a simple question, it offers four buttons that don’t match, and after a few tries you are hunting for a phone number. So when a business hears “AI customer support”, a reasonable first reaction is: isn’t that just another chatbot? It isn’t, and the difference matters for your customers.",
    },
    { type: "h2", text: "What a traditional chatbot does" },
    {
      type: "p",
      text: "A traditional chatbot follows a script. Someone designs a decision tree in advance: if the customer clicks this, show that. Some match keywords to canned replies. They work for a small set of predictable questions, but they break as soon as a customer phrases something differently, asks two things at once or goes off-script.",
    },
    {
      type: "ul",
      items: [
        "Answers come from fixed scripts and menus",
        "Every new question needs someone to build a new path",
        "They lose track of what the customer already said",
        "When they fail, customers are stuck or start again",
      ],
    },
    { type: "h2", text: "What an AI agent does differently" },
    {
      type: "p",
      text: "An AI agent understands what the customer means, not just the words they used. Instead of following a script, it answers from your business knowledge: your products, services, policies and FAQs. It keeps the context of the conversation, so a follow-up question makes sense, and it can recognise when it should not answer and a person should step in.",
    },
    {
      type: "ul",
      items: [
        "Understands questions however they are phrased",
        "Answers from the knowledge you provide, not a fixed script",
        "Remembers the context of the conversation",
        "Hands over to your team with the full history when needed",
      ],
    },
    { type: "h2", text: "Why the difference matters to customers" },
    {
      type: "p",
      text: "Customers don’t care what technology sits behind the chat. They care whether they got a correct answer quickly, and whether they had to repeat themselves. A scripted bot that can’t answer makes the experience worse than no bot at all. An AI agent that answers the routine questions well and hands the rest to a person with context makes support feel faster and more personal.",
    },
    { type: "h2", text: "Why it matters to your team" },
    {
      type: "p",
      text: "Scripted bots need constant maintenance: every product change and every new question means editing flows. An AI agent is maintained by keeping your knowledge up to date. Update your delivery policy once and every answer reflects it. Your team spends less time building bot logic and more time on the conversations that genuinely need them.",
    },
    { type: "h2", text: "What to look for in AI customer support" },
    {
      type: "ol",
      items: [
        "Answers come from your own business knowledge, so they match your policies.",
        "It works on the channels your customers use, not just your website.",
        "It recognises when it is unsure and escalates instead of guessing.",
        "Handovers include the full conversation, so customers never repeat themselves.",
        "You stay in control of what the AI can access and share.",
        "You don’t need an engineering team to set it up or keep it current.",
      ],
    },
    { type: "h2", text: "Where Providiustech fits" },
    {
      type: "p",
      text: "Providiustech goes beyond basic automated chatbots. It understands context, uses your knowledge, and improves over time so conversations feel more natural and accurate. Your AI agents answer on WhatsApp, web chat, Instagram, Telegram, Facebook and email, and when the AI is unsure, the conversation is passed to the right person on your team with the full context.",
    },
  ],

  "build-a-knowledge-base-for-ai-support": [
    {
      type: "p",
      text: "When businesses worry about AI giving wrong answers, the cause is almost always the same: missing, vague or outdated information. An AI support agent answers from the knowledge you give it. Get that right and the answers follow. This guide covers what to include, how to write it and how to keep it current.",
    },
    { type: "h2", text: "Start from your real conversations" },
    {
      type: "p",
      text: "Don’t start with a blank page. Look through recent messages on WhatsApp, Instagram, email and your website chat, and list the questions customers actually ask. Group them by topic. This tells you what your knowledge base must cover first, and in the words your customers use.",
    },
    { type: "h2", text: "What to include" },
    {
      type: "ul",
      items: [
        "Company details: who you are, where you operate, opening hours and how to reach you",
        "Products and services: what each one is, who it is for, what is included and prices",
        "Ordering and booking: the steps, payment options and what happens next",
        "Delivery or service areas, timelines and fees",
        "Policies: returns, refunds, cancellations, warranties and any eligibility rules",
        "Account and onboarding steps, including documents customers need",
        "FAQs: the questions you answer every week, with the answer you would give",
        "What the AI should not handle, and when it should bring in a person",
      ],
    },
    { type: "h2", text: "How to write it so the AI gets it right" },
    {
      type: "ol",
      items: [
        "Be specific. “Returns are accepted within 7 days of delivery” beats “we have a flexible returns policy”.",
        "Write one fact once. Two documents that disagree produce answers that disagree.",
        "Use the words customers use, as well as your internal terms.",
        "State the conditions. If a fee only applies in some cases, say which.",
        "Say what to do next. Good answers end with the step the customer should take.",
        "Mark what is sensitive. Note topics that always go to a person, such as complaints, refunds and payment issues.",
      ],
    },
    { type: "h2", text: "Use what you already have" },
    {
      type: "p",
      text: "You probably have more knowledge written down than you think: your website, product catalogues, policy documents, onboarding guides and price lists. These are a good start. Read them with fresh eyes, remove anything out of date and fill the gaps you found in your conversations.",
    },
    { type: "h2", text: "Keep it current" },
    {
      type: "p",
      text: "A knowledge base is never finished. Prices change, products launch, policies are updated. Make one person responsible for keeping it current, and update it whenever something changes. Each week, review conversations the AI could not answer or that were escalated. Most of them point to a missing or unclear piece of information that takes minutes to fix.",
    },
    { type: "h2", text: "Test before you trust it" },
    {
      type: "p",
      text: "Before going live, ask your AI agent twenty real questions from past conversations. Check every answer against your policies. Where an answer is wrong or incomplete, fix the knowledge, not the question, and test again.",
    },
    { type: "h2", text: "How it works in Providiustech" },
    {
      type: "p",
      text: "In Providiustech you upload your documents or add your website, and your AI agent answers from that knowledge. No code and no engineering team required. Keep that knowledge up to date and your agents stay accurate. Conversations and knowledge are kept private to your workspace, and you stay in control of what your AI agents can access and share.",
    },
  ],

  "customer-support-for-fintech": [
    {
      type: "p",
      text: "When money is involved, customers expect answers immediately. Account access, fees, verification requirements, payment issues and product explanations all generate support requests, and for a fintech business a slow or wrong answer doesn’t just frustrate a customer. It affects trust in the product.",
    },
    { type: "h2", text: "The questions fintech support teams answer every day" },
    {
      type: "ul",
      items: [
        "Product and account information: features, account types, eligibility and requirements",
        "Transactions and payments: how transfers work, timelines and what transaction terms mean",
        "Verification and onboarding: KYC steps and the documents customers need",
        "Fees, limits and service policies",
        "Reports of fraud, suspicious activity or a transaction that went wrong",
      ],
    },
    {
      type: "p",
      text: "The first four are routine. The answer comes from information you already publish or document. The last group is different: it needs a trained person, quickly.",
    },
    { type: "h2", text: "Automate the routine, protect the sensitive" },
    {
      type: "p",
      text: "The right split for fintech support is clear. Let AI agents answer the routine questions instantly and accurately from your approved knowledge. Make sure anything sensitive reaches a trained member of your team straight away, with the full conversation, so they can act without asking the customer to explain again.",
    },
    { type: "h2", text: "Getting KYC and onboarding questions right" },
    {
      type: "p",
      text: "Onboarding is where many fintech customers first need help, and where drop-off is costly. Write your verification steps in plain language: which documents are accepted, what a clear photo looks like, how long verification takes and what to do if it fails. When your AI agent explains these consistently on every channel, fewer customers abandon sign-up halfway.",
    },
    { type: "h2", text: "Payment questions without the risk" },
    {
      type: "p",
      text: "General payment questions, such as how transfers work, typical timelines and what a status means, can be answered from your knowledge base. Questions about a specific transaction usually need your systems and your team. Live payment status can be shared when your systems provide that information; otherwise the AI should guide the customer through the next steps and hand over.",
    },
    { type: "h2", text: "Escalation rules for fintech" },
    {
      type: "ol",
      items: [
        "Any report of fraud or suspicious activity goes to a person immediately.",
        "Disputed or failed transactions that need investigation go to your team.",
        "Complaints and frustrated customers get a human response.",
        "Anything outside your approved knowledge is escalated, never guessed.",
      ],
    },
    { type: "h2", text: "Privacy and control" },
    {
      type: "p",
      text: "Financial customers share sensitive information, so control matters. Choose support tools that keep conversations and knowledge private to your workspace and let you decide what the AI can access and share.",
    },
    { type: "h2", text: "How Providiustech helps fintech teams" },
    {
      type: "p",
      text: "Providiustech AI agents explain account features, payment processes, KYC requirements, fees and limits using your approved knowledge base, and recognise when a customer reports fraud, suspicious activity or a sensitive complaint that requires a trained support specialist. Every conversation, across WhatsApp, web chat, Instagram, Telegram, Facebook and email, sits in one omnichannel inbox.",
    },
  ],

  "reduce-where-is-my-order-messages": [
    {
      type: "p",
      text: "Ask any delivery or logistics support team what they hear most and the answer is the same: “Where is my order?”. Customers want to know where their package is, when it will arrive, how to arrange a delivery and what happens when one fails. When dispatch, operations and support all deal with the same questions, the team gets overwhelmed fast.",
    },
    { type: "h2", text: "Why these messages pile up" },
    {
      type: "ul",
      items: [
        "Customers don’t know how to track a shipment, or what a tracking update means",
        "Delivery windows are vague, so customers check in “just to be sure”",
        "A delay with no explanation triggers several messages from the same person",
        "The same questions arrive on WhatsApp, phone, email and social media at once",
      ],
    },
    { type: "h2", text: "Prevent the question before it’s asked" },
    {
      type: "ol",
      items: [
        "Send the tracking link and a clear delivery window as soon as an order ships.",
        "Explain what each tracking status means in plain words.",
        "Tell customers about delays before they ask, with a new estimate.",
        "Explain what happens after a failed delivery attempt, and how to rebook.",
        "Publish your coverage areas, timelines and fees where customers can find them.",
      ],
    },
    { type: "h2", text: "Answer the rest instantly" },
    {
      type: "p",
      text: "Even with good communication, customers will still ask. Most of these questions have a standard answer: how to track, what a status means, how pickup works, what to do after a missed delivery. An AI agent can answer them immediately on every channel, from your own process documents. Live shipment status can be provided when the relevant tracking data is connected and available; otherwise the AI explains how to check it.",
    },
    { type: "h2", text: "Keep your team for deliveries that go wrong" },
    {
      type: "p",
      text: "Delayed, missed or unsuccessful deliveries and missing packages need someone to investigate. These are the conversations where a fast, human response protects your reputation. When routine tracking questions are handled automatically, your team has the time to resolve these properly, with the full conversation history in front of them.",
    },
    { type: "h2", text: "Don’t forget merchants and partners" },
    {
      type: "p",
      text: "Logistics companies support more than end customers. Merchants ask about pickups, requirements and service coverage; delivery partners ask about processes. These recurring questions can be answered the same way, from the same knowledge.",
    },
    { type: "h2", text: "How Providiustech helps logistics teams" },
    {
      type: "p",
      text: "Providiustech AI agents explain delivery options, coverage, timelines and pricing, answer pickup and scheduling questions, guide customers through delays and failed deliveries, and help them track shipments. They answer customers, merchants and delivery partners on WhatsApp, web chat, Instagram, Telegram, Facebook and email, and hand conversations to your team when an investigation is needed.",
    },
  ],

  "instagram-dm-customer-service-guide": [
    {
      type: "p",
      text: "For many online brands, Instagram is the shop window. Customers discover a product in a post or a story, and their first step is a DM: “How much?”, “Do you have it in black?”, “Do you deliver to my area?”. Those messages are buying signals. How quickly and how well you answer them decides whether the interest turns into a sale.",
    },
    { type: "h2", text: "Why Instagram DMs are different" },
    {
      type: "ul",
      items: [
        "Messages arrive at the moment of interest, often in the evening or at weekends",
        "Questions are short and direct, and customers expect a short, direct reply",
        "Many people message several brands at once and buy from the first good answer",
        "DMs mix with comments, collaborations and spam, so customer questions get lost",
      ],
    },
    { type: "h2", text: "The questions to have answers ready for" },
    {
      type: "ol",
      items: [
        "Price, and what is included",
        "Sizes, colours and availability",
        "How to order and how to pay",
        "Delivery areas, fees and timelines",
        "Returns and exchanges",
        "Where to find you, if you also sell in person",
      ],
    },
    { type: "h2", text: "Tips for better DM customer service" },
    {
      type: "ul",
      items: [
        "Answer the question first, then add detail. Lead with the price if they asked for the price.",
        "Keep replies short enough to read on a phone screen.",
        "Guide the next step: send the order link or tell them exactly how to order.",
        "Be consistent. Every customer should get the same price and policy, whoever replies.",
        "Move complaints to a person quickly, with the conversation history.",
      ],
    },
    { type: "h2", text: "Don’t run Instagram as a separate support desk" },
    {
      type: "p",
      text: "Customers who DM you on Instagram often follow up on WhatsApp or by email. If each channel is handled separately, the second message arrives with no context and the customer has to explain again. Bringing Instagram into the same inbox as your other channels keeps the whole conversation in one place.",
    },
    { type: "h2", text: "When AI makes sense for Instagram" },
    {
      type: "p",
      text: "If you notice the same questions in your DMs every day, replies that wait overnight, or sales lost to slow answers, an AI agent can take the routine questions. It answers from your product and policy information the moment a message arrives, and passes anything that needs a person to your team.",
    },
    {
      type: "p",
      text: "Providiustech connects Instagram alongside WhatsApp, web chat, Telegram, Facebook and email. Your AI agents answer from the business knowledge you provide, everything lands in one omnichannel inbox, and conversations that need a person go to the right member of your team with the full context.",
    },
  ],

  "handling-customer-voice-notes": [
    {
      type: "p",
      text: "Voice notes have become a normal way to communicate. For many customers, especially on WhatsApp, speaking is faster and easier than typing, particularly when the problem takes a while to explain. For businesses, that is good news: a voice note often carries more detail and more feeling than a short text. It also creates real problems for busy support teams.",
    },
    { type: "h2", text: "Why customers send voice notes" },
    {
      type: "ul",
      items: [
        "It is quicker than typing a long message on a phone",
        "It is easier to explain a complicated problem out loud",
        "Some customers are more comfortable speaking than writing",
        "It feels more personal, like talking to a person",
      ],
    },
    { type: "h2", text: "Why voice notes are hard for support teams" },
    {
      type: "ul",
      items: [
        "Someone has to stop and listen, often more than once, in a quiet place",
        "You can’t skim or search a voice note the way you can a text",
        "Details like order numbers or addresses are easy to mishear",
        "Voice notes often sit unanswered longer than text, because they take more effort",
      ],
    },
    { type: "h2", text: "How to handle voice notes well" },
    {
      type: "ol",
      items: [
        "Treat them like any other message. Customers who send a voice note expect the same response time.",
        "Reply in writing when the answer includes details like prices, links or steps, so the customer can refer back to it.",
        "Confirm key details back to the customer, such as an order number, address or date.",
        "Keep the voice note in the conversation history, so anyone picking it up later has the context.",
        "Don’t ask customers to type it out instead. That tells them their preferred way of talking isn’t welcome.",
      ],
    },
    { type: "h2", text: "Where AI helps" },
    {
      type: "p",
      text: "Support tools that handle voice notes alongside text, in the same conversation and the same inbox, remove the biggest problem with them: voice notes getting set aside until someone finds time to listen. Customers can keep talking to you the way they prefer, and your team never loses the context.",
    },
    {
      type: "p",
      text: "With Providiustech, voice notes are supported across all channels. Your AI agents answer from your business knowledge on WhatsApp, web chat, Instagram, Telegram, Facebook and email, and when a conversation needs a person, it is passed to your team with the full context, voice notes included.",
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
