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
  contact?: { email?: string; office?: string };
};

export type FacultyProfile = {
  person: Person;
  frontmatter: FacultyFrontmatter;
  contentHtml: string;
};

const isStringList = (v: unknown) => Array.isArray(v) && v.every((x) => typeof x === "string");

/** Fail the build on a frontmatter value of the wrong type, instead of rendering it wrongly. */
function validateFrontmatter(slug: string, data: Record<string, unknown>): FacultyFrontmatter {
  const bad = (field: string, want: string) => {
    throw new Error(`Faculty profile "${slug}": frontmatter "${field}" must be ${want}.`);
  };
  for (const key of ["title", "department"] as const) {
    if (data[key] !== undefined && typeof data[key] !== "string") bad(key, "a string");
  }
  for (const key of ["honors", "leadership", "positions", "researchInterests"] as const) {
    if (data[key] !== undefined && !isStringList(data[key])) bad(key, "a list of strings");
  }
  const links = data.links;
  if (links !== undefined) {
    const ok =
      Array.isArray(links) &&
      links.every((l) => l && typeof l.label === "string" && typeof l.href === "string");
    if (!ok) bad("links", "a list of { label, href } strings");
  }
  const contact = data.contact as Record<string, unknown> | undefined;
  if (contact !== undefined) {
    const ok =
      typeof contact === "object" &&
      contact !== null &&
      Object.values(contact).every((v) => typeof v === "string");
    if (!ok) bad("contact", "an object of strings (email, office)");
  }
  return data as FacultyFrontmatter;
}

const slugOf = (p: Person) => p.slugOverride ?? toSlug(p.name);

/** Only the groups shown on the faculty and leadership pages get a profile page. Students and staff
 *  cards never link to one, so a page for them would be published and listed in the sitemap with
 *  nothing pointing at it. */
const PROFILE_GROUPS: Person["group"] = ["Faculty", "Leadership", "Professor", "Associate Professor"];
const hasProfilePage = (p: Person) => p.group.some((g) => PROFILE_GROUPS.includes(g));

export function getAllFacultyProfileSlugs(): string[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  const fileSlugs = fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"))
    .map((f) => f.replace(/\.(mdx|md)$/, ""));

  // Only emit slugs that have a matching Faculty or Leadership person. Keeps generateStaticParams
  // honest and surfaces mismatches at build time rather than producing silent 404s.
  return fileSlugs.filter((slug) => people.some((p) => hasProfilePage(p) && slugOf(p) === slug));
}

export function getProfileBySlug(slug: string): FacultyProfile | null {
  // Find the person whose derived slug (or override) matches
  const person = people.find((p) => hasProfilePage(p) && slugOf(p) === slug);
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
    frontmatter: validateFrontmatter(slug, data),
    contentHtml,
  };
}
