// =============================================================================
// PORTFOLIO DATA — THE ONLY FILE YOU NEED TO EDIT
// -----------------------------------------------------------------------------
// All text, links, and content shown on the website are pulled from this file.
// You don't need to touch any component files (.tsx) in src/components to
// change the content — just edit the values below.
// =============================================================================

// -----------------------------------------------------------------------------
// 1. BASIC PROFILE
// -----------------------------------------------------------------------------
export const profile = {
  // Your full name, shown in the Hero section & Footer
  fullName: "Dhewan Agum Mahendra",
  // Short initials for the navbar logo, e.g. "RN" — monospace style
  initials: "DA",
  // Main role/title, shown below your name in the Hero section
  role: "Back-End Developer",
  // Short availability status, shown as a badge above the Hero headline
  availabilityStatus: "Available for Back-End / Systems Engineering roles",
  // Main Hero headline (focused on your engineering expertise)
  heroHeadline: "Building scalable, secure, and maintainable back-end systems.",
  // Short sub-headline below the main headline
  heroSubheadline:
    "Backend Developer with 4 years of experience building scalable and efficient server-side applications using Node.js, TypeScript, JavaScript, and SQL.",
  // Location, shown small in the Hero section (optional, can be left as an empty string)
  location: "Surabaya, Jawa Timur, Indonesia",
  // Your profile photo. Place the image file (e.g. "profile.jpg") in the
  // /public folder, then set its path here, e.g. "/profile.jpg".
  // If left empty ("") or the file doesn't exist yet, it will automatically
  // fall back to a circle with your initials.
  photoUrl: "/projects/profesional-photo.JPG",
  // Short paragraph about yourself for the About section (if used)
  aboutParagraph:
    "Backend Developer with 4 years of experience building scalable and efficient server-side applications using Node.js, TypeScript, JavaScript, and SQL. Proficient in Express.js, NestJS, Docker, gRPC, and Git, with a proven track record delivering projects such as an HR dashboard, a Point of Sale system, and a blockchain transaction app. Experienced across manufacturing, startup, and software house environments.",
  // Path to your CV/Resume file — place the file in the /public folder and set its path here
  resumeUrl: "https://drive.google.com/file/d/1MvRkNvCnvrUHDnzTgqNn7tA6hwivjfA2/view?usp=drive_link",
};

// -----------------------------------------------------------------------------
// 2. "API RESPONSE CARD" SAMPLE FOR THE HERO SECTION
// -----------------------------------------------------------------------------
// This is the data shown inside the "system architecture / API response"
// style visual card in the Hero section. Edit it to match your own style.
export const heroSystemSnapshot = {
  // Small title above the card, e.g. your service name
  serviceName: "[your-service-name]",
  // Status badge, e.g. "operational", "healthy"
  status: "operational",
  // Metric rows shown like a mini dashboard
  metrics: [
    { label: "Requests / min", value: "[10,000+]" },
    { label: "Avg Latency", value: "[45ms]" },
    { label: "Uptime", value: "[99.95%]" },
  ],
  // Short JSON snippet shown in monospace font
  jsonSnippet: `{
  "service": "[your-service-name]",
  "status": "ok",
  "region": "[ap-southeast-1]",
  "version": "[v1.4.2]"
}`,
};

// -----------------------------------------------------------------------------
// 3. TECH STACK & CORE EXPERTISE
// -----------------------------------------------------------------------------
// Grouped by category. Freely add/remove items in each "items" array.
export const techStack = [
  {
    category: "Languages",
    items: ["Node.js", "TypeScript", "JavaScript", "Go"],
  },
  {
    category: "Frameworks",
    items: ["Express.js", "NestJS", "Next.js"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "MySql"],
  },
  {
    category: "Cloud & DevOps", 
    items: ["Docker", "Git", "Linux", "Swagger"],
  },
  {
    category: "Messaging & Caching",
    items: ["Redis", "gRPC", "Websocket", "Message Broker"],
  },
];

// -----------------------------------------------------------------------------
// 4. FEATURED PROJECTS
// -----------------------------------------------------------------------------
// Each object represents one featured project card.
// "architectureNotes" is shown inside the detail modal when the
// "Architecture Notes" button is clicked.
export type Project = {
  id: string;
  name: string;
  summary: string; // Short problem & solution summary (1-3 sentences)
  stack: string[]; // Tech stack used in this project
  highlights: string[]; // Technical highlights / measurable impact
  githubUrl: string;
  liveUrl: string; // Live demo or API docs link
  architectureNotes: string; // More detailed architecture notes (markdown/plain text)
  imageUrl?: string; // Optional screenshot/cover image, place file in /public and reference it here, e.g. "/projects/my-project.png"
};

export const projects: Project[] = [
  {
    id: "ultra-kit-ai",
    name: "Ultra Kit AI (Back End)",
    summary:
      "A sophisticated multi-modal AI platform integrating top LLMs like Gemini and OpenAI for seamless conversational and generative tasks, built on a scalable microservices architecture supporting text, image, video, and audio synthesis.",
    stack: ["Express.js", "Node.js", "REST API", "Sequelize", "WebSocket", "MySQL", "Docker", "Microservices", "Xendit", "AI Agent", "AWS S3"],
    highlights: [
      "Supports multi-modal generative AI (text, image, video, audio)",
      "Integrates Gemini and OpenAI LLMs behind a unified API",
      "Built on a scalable microservices architecture",
    ],
    githubUrl: "[GitHub Link]",
    liveUrl: "[Live Demo / API Docs Link]",
    architectureNotes:
      "Backend built with Express.js and Node.js exposing REST APIs, Sequelize ORM over MySQL, WebSocket for real-time updates, Dockerized microservices, Xendit for payments, AWS S3 for media storage, and SMTP/Firebase for notifications and auth support.",
    imageUrl: "/projects/ultra-kit-ai.png",
  },
  {
    id: "ceetag-pos",
    name: "Ceetag POS (Back End)",
    summary:
      "A point-of-sale application with a semi-ERP system including employee management, inventory, and various other features for business operations.",
    stack: ["Node.js", "Express.js", "TypeScript", "Docker", "Microservices", "Puppeteer", "WebSocket", "MySQL", "Redis", "AWS S3", "Xendit"],
    highlights: [
      "Semi-ERP features: employee management and inventory tracking",
      "Real-time order updates via WebSocket",
      "Automated PDF/report generation using Puppeteer",
    ],
    githubUrl: "[GitHub Link]",
    liveUrl: "[Live Demo / API Docs Link]",
    architectureNotes:
      "Built with Node.js/Express.js and TypeScript as a set of Dockerized microservices, MySQL for transactional data, Redis for caching, Puppeteer for generating receipts/reports, AWS S3 for file storage, and Xendit for payment processing.",
    imageUrl: "/projects/ceetag-pos.png",
  },
  {
    id: "terra-cotta",
    name: "Terra Cotta (Back End)",
    summary:
      "An ongoing e-commerce marketplace specifically designed for the fragrance industry for corporate clients, with easy checkout via Xendit, automated shipping via RajaOngkir, and a voucher/discount engine.",
    stack: ["Nest.js", "Node.js", "REST API", "Sequelize", "WebSocket", "MySQL", "Docker", "Microservices", "Xendit", "RajaOngkir", "AWS S3"],
    highlights: [
      "Integrated Xendit for secure corporate checkout flows",
      "Automated shipping rate calculation and tracking via RajaOngkir",
      "Built a voucher and discount engine to boost customer loyalty",
    ],
    githubUrl: "[GitHub Link]",
    liveUrl: "[Live Demo / API Docs Link]",
    architectureNotes:
      "Node.js/Express.js microservices architecture with Sequelize over MySQL, WebSocket for live order updates, Dockerized deployment, Xendit payment integration, and RajaOngkir for real-time logistics tracking.",
    imageUrl: "/projects/terra-cotta.png",
  },
  {
    id: "hobbiku",
    name: "Hobbiku (Back End)",
    summary:
      "An e-commerce application specifically for selling unique and antique items targeted at interested collectors.",
    stack: ["Node.js", "Express.js", "Xendit", "RajaOngkir", "MySQL", "WebSocket", "Redis", "AWS S3"],
    highlights: [
      "Built a niche e-commerce platform for collectible/antique goods",
      "Integrated Xendit payments and RajaOngkir shipping",
    ],
    githubUrl: "[GitHub Link]",
    liveUrl: "[Live Demo / API Docs Link]",
    architectureNotes:
      "Backend built with Node.js and Express.js, MySQL as the primary database, Redis caching for product/catalog data, WebSocket for real-time order status, and AWS S3 for product image storage.",
    imageUrl: "/projects/hobbiku.png",
  },
  {
    id: "hexapro",
    name: "HexaPro (Back End)",
    summary:
      "An end-to-end ticketing solution including integrated payment gateways, automated QR scanning for entry validation, a promotion engine, an automated refund module, and real-time sales analytics.",
    stack: ["Postman", "Node.js", "Express.js", "MySQL"],
    highlights: [
      "Automated QR scanning for event entry validation",
      "Automated refund module for post-event operations",
      "Real-time sales analytics for data-driven decisions",
    ],
    githubUrl: "[GitHub Link]",
    liveUrl: "[Live Demo / API Docs Link]",
    architectureNotes:
      "REST API backend built with Node.js and Express.js, MySQL as the data store, covering ticket sales, QR-based validation, promotions, refunds, and sales analytics, documented and tested via Postman.",
    imageUrl: "/projects/hexapro.png",
  },
  {
    id: "hr-dashboard",
    name: "Dashboard Website for Human Resource (Fullstack)",
    summary:
      "A human resources dashboard application that updates content on the company website and receives information about job applicants.",
    stack: ["React.js", "Node.js", "Express.js", "React Bootstrap", "Material UI", "Axios", "Multer", "MySQL", "Sequelize", "REST API"],
    highlights: [
      "Built as a fullstack developer handling both frontend and backend",
      "Managed job applicant data and website content updates",
    ],
    githubUrl: "[GitHub Link]",
    liveUrl: "[Live Demo / API Docs Link]",
    architectureNotes:
      "React.js frontend (React Bootstrap, Material UI, Axios) consuming a Node.js/Express.js REST API, with Sequelize over MySQL for data persistence and Multer for handling file/document uploads from applicants.",
    imageUrl: "/projects/hr-dashboard.png",
  },
  {
    id: "blockchain-wallet",
    name: "Blockchain Wallet (Back End)",
    summary:
      "A blockchain wallet used for the operation and management of a wallet on networks such as Ethereum, Binance Smart Chain, Solana, and many more.",
    stack: ["Node.js", "Express.js", "Web3", "MySQL", "Redis", "Blockchain RPC"],
    highlights: [
      "Supports multi-chain wallet operations (Ethereum, BSC, Solana, and more)",
      "Uses Blockchain RPC for direct on-chain interaction",
    ],
    githubUrl: "[GitHub Link]",
    liveUrl: "[Live Demo / API Docs Link]",
    architectureNotes:
      "Backend built with Node.js and Express.js, using Web3 libraries and Blockchain RPC endpoints to interact with multiple chains, MySQL for wallet/transaction records, and Redis for caching chain data.",
    imageUrl: "/projects/blockchain-wallet.png",
  },
  {
    id: "blockchain-payment-gateway",
    name: "Blockchain Payment Gateway (Back End)",
    summary:
      "A payment gateway for multiple blockchain networks using webhook methods, similar to other commercial payment gateways.",
    stack: ["Node.js", "Express.js", "TypeScript", "Web3", "MySQL", "Redis", "Blockchain RPC", "Ethers"],
    highlights: [
      "Webhook-based payment notifications across multiple blockchain networks",
      "Built with Ethers.js and Blockchain RPC for on-chain transaction verification",
    ],
    githubUrl: "[GitHub Link]",
    liveUrl: "[Live Demo / API Docs Link]",
    architectureNotes:
      "TypeScript/Node.js backend using Ethers.js and Web3 to verify on-chain transactions via Blockchain RPC, with MySQL for payment records, Redis caching, and webhooks to notify merchants of payment status changes.",
    imageUrl: "/projects/blockchain-payment-gateway.png",
  },
  {
    id: "rent-car-dashboard",
    name: "Rent Car Dashboard (Fullstack)",
    summary:
      "A web application for car rental management in the form of a dashboard.",
    stack: ["Node.js", "Express.js", "React Bootstrap", "Postman", "Axios", "EJS", "Multer", "PostgreSQL", "Sequelize", "JWT", "REST API", "Bootstrap"],
    highlights: [
      "Built a fullstack dashboard for managing car rental listings",
      "Implemented JWT-based authentication and authorization",
    ],
    githubUrl: "[GitHub Link]",
    liveUrl: "[Live Demo / API Docs Link]",
    architectureNotes:
      "Fullstack app using EJS/React Bootstrap views, a Node.js/Express.js REST API, Sequelize over PostgreSQL, Multer for car image uploads, and JSON Web Token (JWT) for authentication.",
    imageUrl: "/projects/rent-car-dashboard.png",
  },
  {
    id: "second-hand-ecommerce",
    name: "Second Hand E-Commerce (Fullstack)",
    summary:
      "A web-based e-commerce platform for selling used goods, with typical e-commerce features such as buying, selling, and managing product listings.",
    stack: ["Next.js", "Node.js", "Express.js", "React Bootstrap", "Postman", "Axios", "Multer", "PostgreSQL", "Sequelize", "JWT", "REST API"],
    highlights: [
      "Built a Next.js frontend paired with a Node.js/Express.js REST API",
      "Implemented product CRUD operations and JWT-based authentication",
    ],
    githubUrl: "[GitHub Link]",
    liveUrl: "[Live Demo / API Docs Link]",
    architectureNotes:
      "Next.js frontend consuming a Node.js/Express.js REST API, Sequelize ORM over PostgreSQL, Multer for product image uploads, and JWT for authentication across buyer/seller flows.",
    imageUrl: "/projects/second-hand-ecommerce.png",
  },
];

// -----------------------------------------------------------------------------
// 5. EXPERIENCE / TIMELINE
// -----------------------------------------------------------------------------
export type ExperienceItem = {
  id: string;
  role: string; // Job title
  company: string; // Company/organization name
  period: string; // e.g. "Jan 2023 — Present"
  description: string; // Summary of responsibilities/contributions
  tags: string[]; // Relevant technologies/skills during this period
};

export const experience: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "Back-End Service (Freelance)",
    company: "Freelance",
    period: "2023 — Present",
    description:
      "Assisting clients who require back-end developer services and participating in external projects for back-end applications such as ERP, POS, and other application requests.",
    tags: ["Node.js", "Express.Js", "PostgreSQL", "MySql", "Redis",  "Next.Js",  "React.Js"],
  },
  {
    id: "exp-2",
    role: "Back-End Developer",
    company: "Yatech Studio, Kediri",
    period: "Sep 2023 — Nov 2026",
    description:
      "Developed and maintained various backend systems across multiple projects, including a Web3 application, AI integration, a feature-rich Point of Sale (POS) system, an e-commerce platform for hobby-related products, and the backend of an admin panel for an e-ticketing platform.",
    tags: ["Node.js", "NestJS", "Docker", "Bun", "Express.Js", "Redis", "RabbitMQ", "Postgres", "Mysql", "Web3"],
  },
  {
    id: "exp-3",
    role: "Fullstack Developer",
    company: "PT. Seger Ayom Andharbehi, Surabaya",
    period: "Aug 2022 — Dec 2022",
    description:
      "Led the development of an HR management system as a Fullstack Developer, handling both backend (Node.js, Express) and frontend components, including recruitment management, landing page management, and other features.",
    tags: ["Node.js", "Express.js", "PostgreSQL", "Next.Js"],
  },
  {
    id: "exp-4",
    role: "IT Staff",
    company: "PT. Panca Anugerah Integrasindo, Surabaya",
    period: "Aug 2021 — Feb 2022",
    description:
      "Contributed to a government investment map web application project using native PHP, and helped prepare design media for the application's launching event.",
    tags: ["PHP"],
  },
];

// -----------------------------------------------------------------------------
// 6. CONTACT & SOCIAL LINKS
// -----------------------------------------------------------------------------
export const contact = {
  // Short collaboration call-to-action shown in the Contact section
  callToAction:
    "Open to collaboration opportunities, technical discussions, or new Back-End Developer roles. Feel free to reach out anytime.",
  // Email copied via the "copy to clipboard" button
  email: "dhewanagumm@gmail.com",
  socials: [
    { label: "GitHub", url: "https://github.com/dhewan" },
    { label: "LinkedIn", url: "https://linkedin.com/in/dhewan-agum-mahendra-19b178229" },
    { label: "GitLab", url: "https://gitlab.com/dhewan1" },
  ],
};

// -----------------------------------------------------------------------------
// 7. NAVIGATION
// -----------------------------------------------------------------------------
// Labels and anchor ids for the navbar — only change the labels if needed,
// the id must still match the section id on the page.
export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Tech Stack", href: "#tech-stack" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];
