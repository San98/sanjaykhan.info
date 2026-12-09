import part1 from './corporate-motor-underwriting-ai-agents.md?raw';
import part2 from './testing-ai-underwriting-agents.md?raw';

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  series?: string;
  part?: number;
  /** ISO date (YYYY-MM-DD). A post stays hidden until this date. */
  date: string;
  cover: string;
  readMinutes: number;
  body: string;
};

const SERIES = 'Agentic AI in Insurance: Practical Use Cases';

const allPosts: BlogPost[] = [
  {
    slug: 'corporate-motor-underwriting-ai-agents',
    title: "Corporate Motor Underwriting Still Runs on Spreadsheets. Here's Where AI Agents Fit",
    description:
      "Fleet and leasing underwriting still runs on Excel, email and re-keying. Here's how I'd design a team of AI agents to take over the data work, and the lines they should never cross.",
    series: SERIES,
    part: 1,
    date: '2026-12-12',
    cover: '/blog/fleet-underwriting-part-1/cover-part1.png',
    readMinutes: 7,
    body: part1,
  },
  {
    slug: 'testing-ai-underwriting-agents',
    title: 'The Agent We Ship Is the Agent We Test: Keeping an AI Underwriting Agent Within Its Limits',
    description:
      "An AI agent is easy to demo and hard to trust. Here's how I'd prove a fleet underwriting agent stays inside its limits, from the first test to the day a regulator asks why.",
    series: SERIES,
    part: 2,
    date: '2026-12-19',
    cover: '/blog/fleet-underwriting-part-2/cover-part2.png',
    readMinutes: 6,
    body: part2,
  },
];

const today = () => new Date().toISOString().slice(0, 10);

/** Published posts, newest first. Add `?preview` to the URL to see scheduled ones. */
export const getPosts = (preview = false) =>
  allPosts
    .filter((p) => preview || p.date <= today())
    .sort((a, b) => b.date.localeCompare(a.date));

export const getPost = (slug: string, preview = false) =>
  getPosts(preview).find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
