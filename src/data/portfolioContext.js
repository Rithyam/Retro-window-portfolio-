export const PROFILE = {
  name: "Rithyam Pathak",
  badge: "Analyst Dev @ FNZ",
  subtitle: "Gurugram, India · Ex-Amazon SDE Intern",
  bio: "Backend engineer building payments, trading, and account-onboarding systems in .NET/C#, Java, Spring Boot, and RabbitMQ. Outside work I build LLM tooling in Python and compete on Codeforces & LeetCode.",
};

export const PROJECTS = [
  {
    title: "StoryFy",
    meta: "FNZ Internal Hackathon · Team Project",
    date: "Feb 2026",
    description:
      "Generates project-update summaries automatically when Jira ticket states change, removing manual status-update steps across teams. An event-driven agentic workflow receives Jira webhooks, pulls context from Confluence, SharePoint and GitHub PRs, and publishes the summary.",
    tags: ["Event-driven", "Webhooks", "GitHub Actions", "Jira", "Confluence", "SharePoint"],
  },
  {
    title: "Wealth Trading & Payments Engine",
    meta: "FNZ Group · Production Systems",
    date: "2024 – Now",
    description:
      "Reworked order-routing and portfolio transaction workflows in .NET/C# across 3+ asset classes (latency down 18%), built RabbitMQ messaging handling 10,000+ async events/day, and refactored 20+ SQL stored procedures (query time down 40%).",
    tags: [".NET / C#", "RabbitMQ", "SQL Server", "CQRS", "Clean Architecture"],
  },
  {
    title: "Multi-Region Logistics Ingestion",
    meta: "Amazon · SDE Internship",
    date: "Jan – Jun 2024",
    description:
      "Built a multi-threaded data-ingestion pipeline syncing logistics data across 5+ regions and timezones on AWS S3, feeding automated RODB generation. Also shipped Spring Boot checkout attributes and led JDK 8/11 -> 17 migration.",
    tags: ["Java 17", "Spring Boot", "AWS S3", "Multithreading"],
  },
];

export const COMPETITIVE_PROGRAMMING = [
  "Codeforces max rating 1354 · LeetCode max rating 1781",
  "1,200+ problems solved across Codeforces, LeetCode and InterviewBit",
  "Google Kickstart Round D 2022 — global rank 1581",
  "Google Hash Code 2022 — 378,414 points",
];

export const EXPERIENCE = [
  {
    role: "Analyst Developer · FNZ Group",
    location: "Gurugram, India",
    date: "Aug 2024 – Present",
    bullets: [
      "Reworked order-routing and portfolio transaction workflows in .NET/C# across 3+ asset classes; transaction latency down 18%.",
      "Built RabbitMQ messaging handling 10,000+ async events/day across payments, trading and onboarding.",
      "Built internal REST integration APIs; inter-service failures down 30%.",
      "Refactored 20+ SQL stored procedures and views; query time down 40%.",
      "Automated selective solution builds with Teams webhook alerts; compile time down from 25 to 10 minutes.",
      "Contributed to a React micro-frontend setup (shared core repo, client UI, adviser UI).",
      "Ran CI/CD on Azure Pipelines, TeamCity and GitHub Actions; ~2 releases/month; 10+ PR reviews/sprint.",
      "Helped set up the first dev cohort in the India office; mentored 3–4 engineers.",
    ],
  },
  {
    role: "SDE Intern · Amazon",
    location: "Hyderabad, India",
    date: "Jan 2024 – Jun 2024",
    bullets: [
      "Built a multi-threaded data-ingestion pipeline syncing logistics data across 5+ regions and timezones on AWS S3, feeding automated RODB generation.",
      "Added backend attributes for the checkout page using Spring Boot.",
      "Led migration of service packages from JDK 8/11 to JDK 17.",
    ],
  },
];

export const SKILLS = [
  { category: "Languages", items: "Python, C#, Java, JavaScript" },
  { category: "Backend", items: ".NET, Spring Boot, RabbitMQ, REST APIs, CQRS, Clean Architecture" },
  { category: "Data", items: "SQL Server, Postgres, MySQL" },
  { category: "Cloud & DevOps", items: "AWS (S3), Docker, Kubernetes, GitHub Actions, Azure Pipelines, TeamCity, Linux" },
  { category: "Testing & Tools", items: "JUnit, Mockito, New Relic, JFrog" },
];

export const EDUCATION = {
  school: "NIT Silchar",
  degree: "B.Tech, Electronics & Instrumentation Engineering · CGPA 8.33",
  date: "Jul 2020 – Jun 2024",
  notes: "Activities: Design Co-Head, Entrepreneurship Cell · Design Head, Gyansagar (NPO)",
};

export const CONTACT = {
  email: "ridamp123@gmail.com",
  phone: "+91 9936041264",
  phoneHref: "tel:+919936041264",
  linkedin: "https://www.linkedin.com/in/rithyam-pathak-5b478220a/",
  linkedinLabel: "linkedin.com/in/rithyam-pathak-5b478220a",
  github: "https://github.com/rithyam",
  githubLabel: "github.com/rithyam",
  codeforces: "https://codeforces.com/profile/Algo__rhythm",
  codeforcesLabel: "codeforces.com/profile/Algo__rhythm",
};

export function buildPortfolioReply(rawQuery) {
  const q = String(rawQuery || "").toLowerCase().trim();
  if (!q) {
    return "Ask me about Rithyam's experience at FNZ or Amazon, projects like StoryFy, his tech stack, competitive programming, or how to contact him!";
  }

  if (q.includes("fnz") || q.includes("current") || q.includes("work") || q.includes("job") || q.includes("experience")) {
    return "At FNZ Group (Aug 2024 – Present, Gurugram), Rithyam is an Analyst Developer building payments, trading, and account-onboarding systems in .NET/C#. Key impact: cut transaction latency by 18%, built RabbitMQ messaging for 10,000+ async events/day, reduced inter-service failures by 30%, cut SQL query time by 40%, and mentored 3–4 engineers in FNZ's first India dev cohort.";
  }

  if (q.includes("amazon") || q.includes("intern")) {
    return "At Amazon (Jan – Jun 2024, Hyderabad), Rithyam was an SDE Intern. He built a multi-threaded data-ingestion pipeline syncing logistics data across 5+ regions on AWS S3, shipped Spring Boot backend attributes for checkout, and led service migrations from JDK 8/11 to JDK 17.";
  }

  if (q.includes("storyfy") || q.includes("project") || q.includes("hackathon")) {
    return "Rithyam's featured project is StoryFy (Feb 2026, FNZ Hackathon): an event-driven agentic workflow triggered by Jira webhooks that pulls context from Confluence, SharePoint, and GitHub PRs to auto-publish project-update summaries. He has also built high-throughput .NET/RabbitMQ wealth systems and Amazon's multi-region S3 ingestion pipeline.";
  }

  if (q.includes("skill") || q.includes("stack") || q.includes("tech") || q.includes("language") || q.includes("java") || q.includes(".net") || q.includes("python")) {
    return "Core stack: Python, C#, Java, JavaScript | Backend: .NET, Spring Boot, RabbitMQ, REST APIs, CQRS, Clean Architecture | Data: SQL Server, Postgres, MySQL | Cloud/DevOps: AWS S3, Docker, Kubernetes, GitHub Actions, Azure Pipelines, TeamCity, Linux.";
  }

  if (q.includes("cp") || q.includes("competitive") || q.includes("leetcode") || q.includes("codeforces") || q.includes("kickstart") || q.includes("hash")) {
    return "Competitive Programming: 1,200+ problems solved across Codeforces (max 1354), LeetCode (max 1781), and InterviewBit. Ranked 1581 globally in Google Kickstart Round D 2022 and scored 378,414 points in Google Hash Code 2022.";
  }

  if (q.includes("edu") || q.includes("college") || q.includes("nit") || q.includes("degree") || q.includes("cgpa")) {
    return "Rithyam graduated from NIT Silchar (Jul 2020 – Jun 2024) with a B.Tech in Electronics & Instrumentation Engineering (CGPA 8.33), where he was also Design Co-Head at E-Cell and Design Head at Gyansagar (NPO).";
  }

  if (q.includes("contact") || q.includes("email") || q.includes("hire") || q.includes("reach") || q.includes("phone")) {
    return `You can reach Rithyam at ${CONTACT.email} or ${CONTACT.phone}, or use the Contact Me window on the desktop to send him a direct email! LinkedIn: ${CONTACT.linkedinLabel} · GitHub: ${CONTACT.githubLabel}`;
  }

  return "Rithyam Pathak is a Backend Engineer at FNZ Group (ex-Amazon SDE Intern) specializing in .NET/C#, Java, Spring Boot, RabbitMQ, and SQL Server. Try asking specifically about FNZ, Amazon, StoryFy, Skills, Competitive Programming, Education, or Contact!";
}
