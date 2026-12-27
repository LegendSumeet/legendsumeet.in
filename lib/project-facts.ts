export type ProjectFacts = {
  summary: string;
  role: string;
  stack: string[];
  outcome: string;
};

export const projectFacts: Record<string, ProjectFacts> = {
  "rawlens-ai": {
    summary:
      "RawLens is an AI search readability scanner and auto-fixer that compares a page’s raw server HTML with its rendered browser DOM. It identifies content hidden from non-JavaScript AI crawlers, scores AI readability, and generates verified SSR, Schema.org, robots.txt, and Shopify fix bundles.",
    role: "Creator and engineer",
    stack: [
      "Next.js 16",
      "Hono",
      "Cloudflare Workers",
      "Cloudflare Workflows",
      "Cloudflare Browser Rendering",
      "Workers AI Llama 3.3",
      "Zod",
      "Cloudflare D1",
      "Drizzle ORM",
      "Cloudflare KV",
      "Cloudflare R2",
    ],
    outcome:
      "Runs a dual-pass raw HTML and rendered DOM audit, then generates stack-specific fixes for the visibility gaps it finds.",
  },
  searchgpt: {
    summary:
      "SearchGPT is an AI-powered web research assistant that searches the web, analyzes relevant sources, and turns the findings into concise summaries and structured reports. It is designed for students, researchers, writers, and professionals who need faster, clearer research.",
    role: "Creator and developer",
    stack: [
      "Real-time web search",
      "AI-powered summarization",
      "Natural language processing",
    ],
    outcome: "Published as an Android application on Google Play.",
  },
};