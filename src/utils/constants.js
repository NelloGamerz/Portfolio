import {
  Activity,
  CloudCog,
  Database,
  Layers3,
  ServerCog,
  WalletCards,
  Webhook,
} from "lucide-react";

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export const heroStats = [
  { value: "18+", label: "Production systems shipped" },
  { value: "41%", label: "API latency reduced" },
  { value: "99.95%", label: "Reliability target mindset" },
];

export const aboutHighlights = [
  {
    kicker: "Scalability",
    title: "Systems that stay understandable",
    description:
      "I focus on architecture that remains maintainable as traffic, features, and team size increase.",
  },
  {
    kicker: "Backend Depth",
    title: "Services with operational clarity",
    description:
      "From API design to queues, caching, and monitoring, I enjoy the backend details that keep products dependable.",
  },
  {
    kicker: "Performance",
    title: "Speed as a product feature",
    description:
      "I optimize for both perceived speed in the interface and measurable efficiency across services and data access.",
  },
];

export const skillCategories = [
  {
    title: "Frontend",
    summary:
      "Interactive interfaces, scalable component systems, and polished product delivery.",
    icon: Layers3,
    skills: [
      { name: "React", icon: "⚛", level: 95 },
      { name: "Vite", icon: "▲", level: 90 },
      { name: "Tailwind CSS", icon: "✦", level: 92 },
      { name: "Framer Motion", icon: "◌", level: 88 },
      { name: "Redux", icon: "⬢", level: 84 },
      { name: "Zustand", icon: "◎", level: 82 },
    ],
  },
  {
    title: "Backend",
    summary:
      "Robust APIs, microservices, asynchronous workflows, and service reliability.",
    icon: ServerCog,
    skills: [
      { name: "Spring Boot", icon: "❖", level: 94 },
      { name: "Node.js", icon: "⬡", level: 86 },
      { name: "Microservices", icon: "◫", level: 90 },
      { name: "REST APIs", icon: "↔", level: 95 },
      { name: "WebSockets", icon: "⌁", level: 88 },
      { name: "gRPC", icon: "∿", level: 75 },
    ],
  },
  {
    title: "Databases",
    summary:
      "Data models designed for correctness, speed, and evolving product needs.",
    icon: Database,
    skills: [
      { name: "MongoDB", icon: "⬢", level: 92 },
      { name: "PostgreSQL", icon: "◈", level: 86 },
      { name: "Redis", icon: "✸", level: 89 },
      { name: "Firebase", icon: "▲", level: 78 },
      { name: "Prisma", icon: "◬", level: 80 },
      { name: "SQL Tuning", icon: "⋄", level: 84 },
    ],
  },
  {
    title: "DevOps",
    summary:
      "Delivery pipelines, containerization, cloud platforms, and observability practices.",
    icon: CloudCog,
    skills: [
      { name: "Docker", icon: "◼", level: 90 },
      { name: "AWS", icon: "☁", level: 84 },
      { name: "GCP", icon: "◍", level: 76 },
      { name: "CI/CD", icon: "⇢", level: 88 },
      { name: "Kafka", icon: "⋇", level: 82 },
      { name: "Monitoring", icon: "◴", level: 81 },
    ],
  },
];

export const capabilities = [
  {
    title: "Real-time systems",
    description:
      "WebSocket-driven dashboards and collaborative interfaces with low-latency updates.",
    icon: Activity,
  },
  {
    title: "Scalable microservices",
    description:
      "Composable service boundaries, resilient APIs, and clean contracts between domains.",
    icon: ServerCog,
  },
  {
    title: "Caching with Redis",
    description:
      "Lower latency and safer load profiles through cache-aware backend design.",
    icon: Database,
  },
  {
    title: "Event-driven systems",
    description:
      "Kafka-backed workflows for asynchronous processing, resilience, and throughput.",
    icon: Webhook,
  },
  {
    title: "Payment integration",
    description:
      "Secure end-to-end payment flows including Razorpay integration and transaction handling.",
    icon: WalletCards,
  },
];

export const projects = [
  {
    title: "Mekoole",
    kind: "Social Media Platform",
    description:
      "A full-stack meme-sharing social media platform enabling real-time interactions, content discovery, and scalable user engagement, similar to Instagram but focused on memes.",
    stack: ["React", "Spring Boot", "WebSockets", "Redis", "Docker", "AWS"],
    live: "https://github.com/NelloGamerz/Meme-Website",
    github: "https://github.com/NelloGamerz/Meme-Website",
    impact:
      "Built real-time feed updates and notifications using WebSockets, implemented Redis caching for high-performance content delivery, and designed scalable backend APIs to handle concurrent user interactions and media-heavy workloads.",
  },
  {
    title: "Personal Secure Remote Server",
    kind: "Infrastructure",
    description:
      "A centralized backend system for secure device management, real-time communication, and adaptive file transfer across distributed clients.",
    stack: ["Spring Boot", "Redis", "Firebase", "Tauri"],
    live: "https://github.com/NelloGamerz/Personal-Server",
    github: "https://github.com/NelloGamerz/Personal-Server",
    impact:
      "Enabled real-time device synchronization and alerts using Firebase Cloud Messaging (FCM) and optimized file transfers with adaptive bandwidth control based on network conditions.",
  },
  {
    title: "URL Shortener (High-Performance)",
    kind: "Backend System",
    description:
      "A scalable URL shortening service with collision-resistant ID generation and ultra-fast redirection using cache-backed architecture.",
    stack: ["Java", "Spring Boot", "Redis"],
    live: "https://github.com/NelloGamerz/Url-Shortner",
    github: "https://github.com/NelloGamerz/Url-Shortner",
    impact:
      "Achieved sub-50ms redirect latency and reduced database load by 65% using Redis caching, with extensible architecture leveraging Factory and Strategy design patterns.",
  },
  {
    title: "Smart YouTube Play/Pause (Chrome Extension)",
    kind: "Productivity Tool",
    description:
      "A Chrome extension that intelligently controls YouTube playback using context-aware triggers, enhancing user productivity and seamless media control.",
    stack: ["JavaScript", "Chrome Extension API"],
    live: "http://smart-youtube-play-pause.vercel.app/",
    github: "https://github.com/NelloGamerz/Smart-youtube-play-pause",
    impact:
      "Automated play/pause behavior based on user activity and tab focus, improving multitasking efficiency and eliminating manual media control interruptions.",
  },
];

export const experiences = [
  {
    period: "2025 - Present",
    role: "Software Developer",
    company: "TooClarity",
    summary:
      "Building scalable backend systems and real-time infrastructures with a focus on performance, security, and distributed workflows.",
    achievements: [
      "Engineered a scalable RBAC-based authorization system using Node.js and Redis, enabling dynamic permission management across 1,000+ user segments.",
      "Implemented secure authentication and payment workflows integrating Google OAuth, OTP verification, and Razorpay APIs, improving login reliability and transaction success rates.",
      "Designed and deployed an Elasticsearch-powered search engine, enhancing content discoverability and increasing user engagement by 40%.",
      "Built an asynchronous analytics pipeline using Redis to process 10K+ daily events, reducing database load by 45% and improving API latency by 60%.",
    ],
  },
  {
    period: "2025 - 2025",
    role: "Software Developer Intern",
    company: "Marg Erp.",
    summary:
      "Worked across APIs, analytics interfaces, and infrastructure improvements for enterprise software products.",
    achievements: [
      "Built integrations and reporting flows for enterprise clients with a focus on stability.",
      "Standardized containerized development environments to improve onboarding and consistency.",
      "Supported backend reliability work around retries, queues, and alerting workflows.",
    ],
  },
];

export const socials = [
  { label: "GitHub", href: "https://github.com/NelloGamerz" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/karan-pareek-337067270",
  },
  { label: "Email", href: "mailto:karanpareek1112@gmail.com" },
];
