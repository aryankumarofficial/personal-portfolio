export type Project = {
  id: string;
  featured?: boolean;
  title: string;
  description: string;
  contribution: string;
  implementation: string;
  tech: readonly string[];
  github?: string;
  live?: string;
  image: string;
  imageAlt: string;
};

export const projects: Project[] = [
  {
    id: "pulsecheck-saas",
    featured: true,
    title: "PulseCheck – Downtime Monitoring SaaS",
    description:
      "Teams use PulseCheck to see when a monitored endpoint goes down and how long it takes to respond.",
    contribution:
      "I built the scheduled checks and the dashboard that shows uptime, response times and incidents.",
    implementation:
      "The monitor check route loads active endpoints from InsForge, measures their responses and records the results. The dashboard groups monitor history and incidents for review.",
    tech: ["Next.js", "TypeScript", "InsForge", "PostgreSQL"],
    github: "https://github.com/aryankumarofficial/pulse-check",
    image: "/images/projects/pulse-check.png",
    imageAlt:
      "PulseCheck dashboard showing uptime, latency and a list of monitors.",
  },
  {
    id: "kanha-organics",
    featured: true,
    title: "Kanha Organics",
    description:
      "An online store for shoppers ordering ghee and pantry products directly from the producer.",
    contribution:
      "I developed the storefront with a teammate, connecting the catalogue to the ordering flow.",
    implementation:
      "Shoppers browse product variants, add items to their cart and continue to checkout. The team manages catalogue content through the admin area.",
    tech: ["Next.js", "PostgreSQL", "Prisma"],
    live: "https://www.kanhaorganics.com/",
    image: "/images/projects/kanha-organics.webp",
    imageAlt:
      "Kanha Organics storefront with a jar of A2 cow ghee in the featured banner.",
  },
  {
    id: "agrilearn-nexus",
    featured: true,
    title: "AgriLearn Nexus",
    description:
      "AgriLearn Nexus helps participants register for agriculture training and track their submissions.",
    contribution:
      "I worked on the backend in a two-person team at Arks Labs, supporting registrations and submission tracking.",
    implementation:
      "The registration flow validates submitted details, persists the record with Prisma and schedules notifications through Inngest. Staff use an admin dashboard to review submissions.",
    tech: ["Next.js", "TypeScript", "Prisma", "Inngest"],
    github: "https://github.com/agrilearn-Nexus/agrilearn-temp",
    live: "https://agrilearnnexus.com",
    image: "/images/projects/agrilearn-nexus.png",
    imageAlt:
      "AgriLearn Nexus home screen with registration and services links over a photograph of farmland.",
  },
  {
    id: "netpulse",
    featured: true,
    title: "NetPulse",
    description:
      "A Windows overlay for checking upload speed, download speed and latency while another app is open.",
    contribution:
      "I built the bandwidth display, optional ping and jitter view, and click-through controls.",
    implementation:
      "The overlay reads network adapter throughput and displays it in KB/s or Mbps. Its tray controls let users adjust the theme, position and mouse behaviour.",
    tech: ["Windows", "C++"],
    github: "https://github.com/Jatayu-Technology/Net-Pulse",
    live: "https://net-pulse.aryankumarofficial.dev/",
    image: "/images/projects/netpulse.webp",
    imageAlt: "NetPulse product page showing the Windows bandwidth overlay.",
  },
  {
    id: "jct-journal",
    title: "JCT Journal Management System",
    description:
      "JCT Journals gives authors and editors a shared place to follow a manuscript from submission to publication.",
    contribution:
      "I built the manuscript submission, payment and publication workflows for the journal.",
    implementation:
      "Authors submit papers and track their status. Editors update review decisions, and the payment and archive routes connect accepted papers to publication.",
    tech: ["Next.js", "PostgreSQL", "Prisma", "Razorpay"],
    github: "https://github.com/aryankumarofficial/jct",
    live: "https://jct.aryankumarofficial.dev",
    image: "/images/projects/jct-journal.png",
    imageAlt:
      "JCT Journals home screen with paper search and manuscript submission links.",
  },
  {
    id: "blind-app",
    title: "Blind – Anonymous College Community",
    description:
      "Blind gives college students a place to post and reply under an anonymous identity.",
    contribution:
      "I contributed API routes, college-email verification, pagination and nested replies to the open-source app.",
    implementation:
      "Registration verifies a college email with a one-time code. Separate routes handle posts, comments and votes, with PostgreSQL records accessed through Prisma.",
    tech: ["Next.js", "PostgreSQL", "Prisma", "TanStack Query"],
    github: "https://github.com/NalinDalal/blind-app",
    live: "https://blind.aryankumarofficial.dev",
    image: "/images/projects/blind-app.png",
    imageAlt:
      "Blind community feed with an anonymous post composer and discussion threads.",
  },
  {
    id: "imagekit-online-store",
    title: "ImageKit Shop",
    description:
      "ImageKit Shop lets visitors browse digital images and buy a product variant.",
    contribution:
      "I built the product catalogue, checkout and admin product screens.",
    implementation:
      "Product and order models store the catalogue and purchases. ImageKit handles media and a Razorpay webhook receives payment updates.",
    tech: ["Next.js", "Mongoose", "ImageKit", "Razorpay"],
    github: "https://github.com/aryankumarofficial/imagekit-online-store",
    live: "https://image-store-delta.vercel.app/",
    image: "/images/projects/image-kit.png",
    imageAlt: "ImageKit Shop storefront with catalogue and sign-in actions.",
  },
  {
    id: "fitwell",
    title: "FitWell – Wellness Dashboard",
    description:
      "FitWell brings daily wellness goals, moods and workout plans into one dashboard.",
    contribution:
      "I built the dashboard widgets for mood check-ins, habit lists and workout scheduling.",
    implementation:
      "The dashboard combines a mood tracker, checklist planner and workout schedule. Visitors can adjust the theme from the same screen.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/aryankumarofficial/fitwell",
    live: "https://the-fitwell.vercel.app",
    image: "/images/projects/fitwell.png",
    imageAlt:
      "FitWell dashboard showing daily metrics, a profile and a mood check-in.",
  },
  {
    id: "cloudnote",
    title: "CloudNote – Note-Taking App",
    description:
      "CloudNote gives signed-in users a place to keep and edit personal notes.",
    contribution:
      "I built the notes screens and their create, read, update and delete routes.",
    implementation:
      "Each note has its own edit page. The account flow supports email verification and password reset, and the API stores notes in MongoDB.",
    tech: ["Next.js", "TypeScript", "MongoDB"],
    github: "https://github.com/aryankumarofficial/cloudnote",
    live: "https://cloudinote.vercel.app",
    image: "/images/projects/cloudnote.png",
    imageAlt: "CloudNote notes list with edit, delete and add controls.",
  },
  {
    id: "debugoist",
    title: "DebugOIST – University Tech Club Platform",
    description:
      "DebugOIST helps students find tech club events and register to attend.",
    contribution:
      "I contributed the event management and registration workflow for the club site.",
    implementation:
      "Students register from the event listing. Organisers use separate pages to create events, edit details and review registrations.",
    tech: ["Next.js", "TypeScript", "Mongoose"],
    github: "https://github.com/aryankumarofficial/DebugOIST",
    live: "https://debugoist.vercel.app/en",
    image: "/images/projects/debugoist.png",
    imageAlt:
      "DebugOIST event management page showing event cards and an action to add an event.",
  },
];
