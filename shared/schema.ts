import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const auditRequests = pgTable("audit_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  storeUrl: text("store_url").notNull(),
  monthlyTraffic: text("monthly_traffic").notNull(),
  monthlyRevenue: text("monthly_revenue").notNull(),
  mainChallenge: text("main_challenge").notNull(),
  email: text("email").notNull(),
  whatsapp: text("whatsapp"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertAuditRequestSchema = createInsertSchema(auditRequests).omit({
  id: true,
  createdAt: true,
});

export type InsertAuditRequest = z.infer<typeof insertAuditRequestSchema>;
export type AuditRequest = typeof auditRequests.$inferSelect;

export const contactSubmissions = pgTable("contact_submissions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  storeUrl: text("store_url").notNull(),
  challenge: text("challenge").notNull(),
  email: text("email").notNull(),
  whatsapp: text("whatsapp"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertContactSchema = createInsertSchema(contactSubmissions).omit({
  id: true,
  createdAt: true,
});

export type InsertContact = z.infer<typeof insertContactSchema>;
export type ContactSubmission = typeof contactSubmissions.$inferSelect;

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  primaryMetric: string;
  description: string;
  problem: string;
  approach: string[];
  changes: string[];
  results: {
    conversionRate: string;
    revenueImpact: string;
    speedImprovement?: string;
  };
  quote?: {
    text: string;
    author: string;
    role: string;
  };
}

export interface ArticleSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  /** Numbered steps; rendered as an ordered list. */
  steps?: string[];
  subsections?: { heading: string; paragraphs?: string[]; bullets?: string[] }[];
  /** Code example (e.g. Liquid), rendered after the paragraphs. */
  code?: { language?: string; caption?: string; content: string };
  /** Data table (cells support inline links). Rendered after the paragraphs. */
  table?: { caption?: string; headers: string[]; rows: string[][] };
  /** Highlighted worked example, e.g. "Founder's math". Rendered at the end of the section. */
  callout?: {
    label?: string;
    title: string;
    paragraphs?: string[];
    rows?: { label: string; value: string }[];
    note?: string;
  };
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: "conversion" | "speed" | "apps" | "ux" | "ai";
  readTime: string;
  /** Intro paragraphs, shown before the sections.
   *  Text fields support inline links written as [anchor text](url): cite sources inline, not in a list. */
  content: string[];
  checklist?: string[];
  /** SEO <title>; falls back to `${title} | TwoClicks`. Aim for 50-60 characters. */
  metaTitle?: string;
  /** SEO meta description; falls back to summary. Aim for 140-160 characters. */
  metaDescription?: string;
  primaryKeyword?: string;
  keywords?: string[];
  /** ISO date, e.g. "2026-11-28". */
  datePublished?: string;
  dateModified?: string;
  author?: string;
  /** e.g. "Founder, TwoClicks Media". */
  authorRole?: string;
  authorBio?: string;
  /** Path or URL of the author's photo. Without one, initials are shown. */
  authorImage?: string;
  /** Open Graph / Twitter description; falls back to the summary. */
  socialDescription?: string;
  /** Call to action shown right after the checklist. */
  cta?: { heading: string; text: string; button: string; href: string };
  /** Emit HowTo structured data built from the "Step N:" sections. */
  howTo?: boolean;
  /** Grouped checklist with continuous numbering (used instead of `checklist`). */
  checklistTitle?: string;
  checklistIntro?: string;
  checklistGroups?: { title: string; items: string[] }[];
  /** Short direct answer shown at the top: what AI assistants and featured snippets quote. */
  keyTakeaways?: string[];
  sections?: ArticleSection[];
  faqs?: { question: string; answer: string }[];
  relatedSlugs?: string[];
  /** Headline numbers shown as stat cards. Only use figures with a source. */
  stats?: { value: string; label: string; source?: string; sourceUrl?: string }[];
}

export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  includes: string[];
  outcome: string;
}
