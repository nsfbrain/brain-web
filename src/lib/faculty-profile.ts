import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { Marked } from "marked";
import { people, type Person } from "@/data/people";
import { toSlug } from "@/lib/slug";

const CONTENT_DIR = path.join(process.cwd(), "src/content/faculty");

// Bio headings are demoted one level: the page already has an h2 ("Biography") above the bio,
// so a markdown "##" must render as h3 to keep heading order.
const bioMarkdown = new Marked({
  renderer: {
    heading({ tokens, depth }) {
      const level = Math.min(depth + 1, 6);
      return `<h${level}>${this.parser.parseInline(tokens)}</h${level}>\n`;
    },
  },
});

export type FacultyFrontmatter = {
  /** Primary academic title, e.g. "Distinguished Professor of ECE" */
  title?: string;
  /** Department and institution line, e.g. "Dept. of ECE, University of Houston" */
  department?: string;
  /** Honors/fellowships shown as a muted single line */
  honors?: string[];
  /** Directorship / leadership roles — grouped to avoid repeated "Director" noise */
  leadership?: string[];
  /** Fallback flat list (legacy / simple profiles) */
  positions?: string[];
  researchInterests?: string[];
  links?: { label: string; href: string }[];
  contact?: { email?: string; office?: string; phone?: string };
};

export type FacultyProfile = {
  person: Person;
  frontmatter: FacultyFrontmatter;
  contentHtml: string;
};

export function getAllFacultyProfileSlugs(): string[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  const fileSlugs = fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"))
    .map((f) => f.replace(/\.(mdx|md)$/, ""));

  // Only emit slugs that have a matching Person — keeps generateStaticParams honest
  // and surfaces mismatches at build time rather than producing silent 404s.
  return fileSlugs.filter((slug) =>
    people.some((p) => (p.slugOverride ?? toSlug(p.name)) === slug)
  );
}

export function getProfileBySlug(slug: string): FacultyProfile | null {
  // Find the person whose derived slug (or override) matches
  const person = people.find(
    (p) => (p.slugOverride ?? toSlug(p.name)) === slug
  );
  if (!person) return null;

  // Find the MDX file
  const mdxPath = path.join(CONTENT_DIR, `${slug}.mdx`);
  const mdPath = path.join(CONTENT_DIR, `${slug}.md`);
  const filePath = fs.existsSync(mdxPath) ? mdxPath : fs.existsSync(mdPath) ? mdPath : null;
  if (!filePath) return null;

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const contentHtml = bioMarkdown.parse(content, { async: false }) as string;

  return {
    person,
    frontmatter: data as FacultyFrontmatter,
    contentHtml,
  };
}
