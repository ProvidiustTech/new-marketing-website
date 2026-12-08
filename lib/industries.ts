/**
 * Industries: shown in the tabs on /industries and as their own pages at /industries/[slug].
 */
export type Tone = "hl" | "plain" | "accent";
export type Card = { title: string; body: string; tone: Tone };
export type Industry = {
  label: string;
  title: string;
  body: string[];
  tags: string[];
  cards: Card[];
  /** URL segment for /industries/[slug]. */
  slug: string;
  /** Search title and description for the industry's own page. */
  seoTitle: string;
  description: string;
  image: { src: string; alt: string };
  faqs: { q: string; a: string }[];
};

// Copy transcribed from the Figma Industries page and frames 2147224258 / 263 / 264.
// Card order is always: highlighted, plain, cyan, wide plain, highlighted.
export const INDUSTRIES: Industry[] = [
  {
    label: "E-commerce & Retail",
    slug: "ecommerce",
    seoTitle: "AI Customer Support for E-commerce & Retail",
    description:
      "AI agents that answer product, ordering, delivery and returns questions for online stores and retail brands on WhatsApp, Instagram, web chat and email, and hand the rest to your team.",
    image: { src: "/img/ind-ecommerce.webp", alt: "An online store open on a laptop beside packed boxes ready to ship" },
    faqs: [
      { q: "Can the AI answer questions about my products?", a: "Yes. Your agents answer from the business knowledge you provide: your products, prices, policies and FAQs. Keep that knowledge up to date and your agents stay accurate." },
      { q: "Can it give live order or delivery updates?", a: "Live order, payment or delivery status can be shared when your systems provide that information. Otherwise your agents guide customers through the next steps and hand over to your team." },
      { q: "What happens with complaints or refund disputes?", a: "Conversations that need a person are passed to the right member of your team with the full context, so the customer never has to repeat themselves." },
    ],
    title: "More Orders Shouldn't Mean More Unanswered Messages.",
    body: [
      "As your store grows, customer support grows with it. Customers want to know what you're selling, how to order, when their order will arrive e.t.c.",
      "When the same questions keep coming through WhatsApp, Instagram, email and other channels, your team spends more time answering enquiries than actually managing your business.",
    ],
    tags: ["Online stores", "Retail brands", "Fashion", "Lifestyle", "Product-based businesses."],
    cards: [
      { title: "Product enquiries", body: "Guide customers through how to purchase, explain ordering processes and help them understand what they need to complete a purchase.", tone: "hl" },
      { title: "Shopping and ordering guidance", body: "Guide customers through how to purchase, explain ordering processes and help them understand what they need to complete a purchase.", tone: "plain" },
      { title: "Delivery and fulfilment enquiries", body: "Explain delivery timelines, shipping options, fulfilment policies and delivery procedures using your business's available information.", tone: "accent" },
      { title: "Returns, refunds and exchanges", body: "Explain your return and refund policies, eligibility, procedures and what customers need to do next.", tone: "plain" },
      { title: "Order-related questions", body: "Handle common questions about ordering, purchases, customer requests and next steps, while directing enquiries requiring order-specific investigation to your team.", tone: "hl" },
    ],
  },
  {
    label: "Financial Services",
    slug: "financial-services",
    seoTitle: "AI Customer Support for Fintech & Financial Services",
    description:
      "AI agents for digital banks, payment providers and money transfer services that explain accounts, fees, KYC and payments, and escalate fraud or sensitive issues to your team.",
    image: { src: "/img/ind-fintech.webp", alt: "Support agents with headsets working at a financial services company" },
    faqs: [
      { q: "Can the AI explain KYC and onboarding steps?", a: "Yes. Your agents explain verification steps, onboarding processes and the documents customers need, using the information you provide." },
      { q: "What happens when a customer reports fraud?", a: "Your agents recognise reports of fraud, suspicious activity or unresolved financial issues and hand them to a trained member of your team with the full conversation." },
      { q: "Is customer data kept private?", a: "Conversations and knowledge are kept private to your workspace, and you stay in control of what your AI agents can access and share." },
    ],
    title: "When Money Is Involved, Customers Expect Answers Immediately.",
    body: [
      "Financial products come with questions that customers don't want to wait hours to have answered. Account access, fees, verification requirements, payment issues and product explanations all generate support requests.",
      "For fintech businesses, an inefficient response isn't just an inconvenience. It can affect trust in the product and confidence in the  support team.",
    ],
    tags: ["Digital banks", "Payment providers", "Money transfer services", "Payment platforms"],
    cards: [
      { title: "Product and account information", body: "Explain account features, available services, account types, eligibility, product requirements and how your financial products work.", tone: "hl" },
      { title: "Transaction and payment enquiries", body: "Guide customers through common payment questions, transfer processes, transaction terminology and the appropriate steps for reporting payment issues.", tone: "plain" },
      { title: "Verification and onboarding guidance", body: "Explain KYC requirements, verification steps, onboarding processes and documentation customers need to complete.", tone: "accent" },
      { title: "Fees, limits and service policies", body: "Answer questions about charges, limits, service conditions, product policies and other information using your approved knowledge base.", tone: "plain" },
      { title: "Sensitive issue escalation", body: "Recognise when a customer reports fraud, suspicious activity, an unresolved financial issue or a sensitive complaint that requires a trained support specialist.", tone: "hl" },
    ],
  },
  {
    label: "Delivery & Logistics",
    slug: "logistics",
    seoTitle: "AI Customer Support for Delivery & Logistics Companies",
    description:
      "AI agents for courier, last-mile and logistics companies that answer delivery, pickup and tracking questions, guide customers through failed deliveries and bring in your team when needed.",
    image: { src: "/img/ind-logistics.webp", alt: "A logistics worker checking deliveries on a tablet beside a delivery van" },
    faqs: [
      { q: "Can customers track shipments through the AI?", a: "Live shipment status can be provided when the relevant tracking data is connected and available. Otherwise your agents explain how to track a delivery and what each update means." },
      { q: "How are failed or delayed deliveries handled?", a: "Your agents guide customers through your process for delays, failed attempts and missing packages, and hand conversations to your team when an investigation is needed." },
      { q: "Can it support merchants and delivery partners too?", a: "Yes. Your agents can answer recurring questions from customers, merchants and delivery partners about your services, requirements and processes." },
    ],
    title: "Keep Deliveries Moving And Customers Informed Per Second.",
    body: [
      "Customers want to know where their package is, when it will arrive, how to arrange a delivery, what happens when a delivery fails, and how to resolve issues along the way.",
      "For logistics businesses, support enquiries can quickly become overwhelming especially when dispatch, operations and customer support are all dealing with the same customer issues",
    ],
    tags: ["Courier companies", "Last-mile delivery services", "Logistics operators", "Dispatch businesses", "Shipping providers"],
    cards: [
      { title: "Delivery service enquiries", body: "Explain delivery options, service coverage, delivery timelines, pricing information and the processes customers need to understand before booking.", tone: "hl" },
      { title: "Pickup and delivery arrangements", body: "Answer questions about pickup requests, delivery arrangements, scheduling procedures and the information customers need to provide.", tone: "plain" },
      { title: "Delayed, missed or unsuccessful deliveries", body: "Guide customers through your processes for delays, failed delivery attempts, missing packages and delivery-related complaints.", tone: "accent" },
      { title: "Tracking and delivery guidance", body: "Help customers understand how to track shipments, interpret delivery updates and navigate your tracking or delivery process. Live shipment status can be provided when the relevant tracking data is connected and available.", tone: "plain" },
      { title: "Customer and merchant support", body: "Respond to recurring questions from customers, merchants and delivery partners about your logistics services, requirements and processes.", tone: "hl" },
    ],
  },
  {
    label: "Professional & Service Businesses",
    slug: "service-businesses",
    seoTitle: "AI Customer Support for Service & Appointment-Based Businesses",
    description:
      "AI agents for salons, clinics, consultants and repair businesses that answer service, pricing and booking questions and hand customers to your team when they are ready.",
    image: { src: "/img/ind-services.webp", alt: "A receptionist taking a call at a spa and wellness front desk" },
    faqs: [
      { q: "Can the AI answer booking questions?", a: "Yes. Your agents explain your services, booking procedures and what customers need to prepare, using the information you provide." },
      { q: "Can it share prices and packages?", a: "Your agents share the pricing, packages and consultation fees you define, so customers know what to expect before they engage." },
      { q: "When does my team take over?", a: "Your agents handle preliminary enquiries and hand conversations to your team when individual attention is required, with the full context." },
    ],
    title: "Your Customers Need Your Services, Support Shouldn’t Be A Blocker.",
    body: [
      "Whether you're providing consultations, treatments, repairs, professional services or specialised customer experiences, customers often need information before they're ready to book or engage.",
      "Providiustech helps service-based businesses turn incoming enquiries into informed customers, while keeping their teams available for the work that actually requires them.",
    ],
    tags: ["Beauty and wellness businesses", "Consulting firms", "Appointment-based services.", "Repair and maintenance businesses"],
    cards: [
      { title: "Service information", body: "Explain your services, packages, offerings, processes, what is included and how customers can determine which service is right for them.", tone: "hl" },
      { title: "Booking and appointment enquiries", body: "Answer questions about appointments, booking procedures, available services, scheduling requirements and how customers can secure a booking.", tone: "plain" },
      { title: "Pricing and consultation enquiries", body: "Provide information about service pricing, packages, consultation fees and other business-defined costs, helping customers understand what to expect before engaging.", tone: "accent" },
      { title: "Customer follow-up and human assistance", body: "Handle preliminary enquiries, guide prospective customers through next steps and hand conversations over to your team when individual attention is required.", tone: "plain" },
      { title: "Requirements and preparation", body: "Explain what customers need before an appointment, consultation, service visit or engagement, including preparation steps and relevant policies.", tone: "hl" },
    ],
  },
];

export function getIndustry(slug: string): Industry | undefined {
  return INDUSTRIES.find((i) => i.slug === slug);
}
