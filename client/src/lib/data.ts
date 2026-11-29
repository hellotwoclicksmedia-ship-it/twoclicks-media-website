import type { CaseStudy, BlogArticle, Service } from "@shared/schema";
import { aiArticlesPart1 } from "./articles-ai-1";
import { aiArticlesPart2 } from "./articles-ai-2";
import { coreArticles } from "./articles-core";
import { estimateReadTime } from "./blog";

export const services: Service[] = [
  {
    id: "cro",
    title: "Conversion Rate Optimization (CRO)",
    shortDescription: "We identify leaks, test hypotheses, and optimise product, cart, and checkout flows to increase revenue from existing traffic.",
    description: "We analyse user behaviour, funnels, and friction points — then test and optimise what actually moves revenue.",
    includes: [
      "Funnel & UX audits",
      "Product page optimisation",
      "Cart & checkout improvements",
      "A/B testing & experiments",
      "Conversion tracking setup"
    ],
    outcome: "Higher revenue from the same traffic."
  },
  {
    id: "revamps",
    title: "Shopify Store Revamps",
    shortDescription: "Design and UX improvements driven by conversion data — not aesthetics alone.",
    description: "Redesigns driven by clarity, speed, and conversion — not trends.",
    includes: [
      "UX & IA restructuring",
      "Homepage & PDP redesign",
      "Checkout optimisation",
      "Mobile-first improvements"
    ],
    outcome: "A store that feels trustworthy, fast, and conversion-ready."
  },
  {
    id: "apps",
    title: "App Integration & Cleanup",
    shortDescription: "We audit, remove overlap, integrate correctly, and ensure apps actually improve performance.",
    description: "We audit, remove bloat, and integrate only what your store actually needs.",
    includes: [
      "App audits & replacements",
      "Proper configuration",
      "Custom app workflows",
      "Performance checks"
    ],
    outcome: "Faster store, fewer conflicts, cleaner logic."
  },
  {
    id: "speed",
    title: "Speed & Performance Optimization",
    shortDescription: "LCP, CLS, load time fixes that directly impact conversion and ad efficiency.",
    description: "We improve metrics that impact conversion and ads.",
    includes: [
      "LCP / CLS fixes",
      "Image & script optimisation",
      "Theme performance tuning"
    ],
    outcome: "Faster load times, better UX, higher conversion."
  }
];

export const caseStudies: CaseStudy[] = [
  {
    id: "1",
    slug: "doubling-revenue-90-days",
    title: "Doubling revenue in 3 months",
    primaryMetric: "0.54% → 1.2% conversion rate",
    description: "Store revamp + CRO + speed optimisation",
    problem: "This DTC skincare brand had strong traffic from paid ads but a conversion rate stuck at 0.54%. Their product pages lacked clear value propositions, the checkout had unnecessary friction, and mobile experience was subpar.",
    approach: [
      "Deep audit of analytics, heatmaps, and user recordings",
      "Identified 23 conversion blockers across the funnel",
      "Prioritised fixes by revenue impact potential",
      "Implemented changes in 30-day sprints with A/B testing"
    ],
    changes: [
      "Redesigned product pages with clear benefit hierarchy",
      "Simplified checkout to 2 steps from 4",
      "Added trust signals at key decision points",
      "Optimised mobile navigation and CTA placement",
      "Reduced page load time from 4.2s to 1.8s"
    ],
    results: {
      conversionRate: "0.54% → 1.2% (+122%)",
      revenueImpact: "100% revenue growth in 3 months",
      speedImprovement: "4.2s → 1.8s load time"
    },
    quote: {
      text: "TwoClicks didn't just redesign our store — they transformed how we think about conversion. The results speak for themselves.",
      author: "Sarah M.",
      role: "Founder, DTC Skincare Brand"
    }
  },
  {
    id: "2",
    slug: "messy-launch-to-conversion-ready",
    title: "From messy launch to conversion-ready store",
    primaryMetric: "Launch → 2.1% conversion rate",
    description: "New Shopify build with performance-first UX",
    problem: "A new wellness brand launched with a template-based store that looked generic and performed poorly. They had a great product but the store didn't communicate its value or build trust.",
    approach: [
      "Complete UX audit and competitor analysis",
      "Developed conversion-focused wireframes",
      "Built custom theme with performance as priority",
      "Integrated essential apps without bloat"
    ],
    changes: [
      "Custom homepage with clear brand story",
      "Product pages optimised for mobile-first",
      "Streamlined navigation structure",
      "Fast-loading image optimization",
      "Strategic social proof placement"
    ],
    results: {
      conversionRate: "2.1% from day one",
      revenueImpact: "Exceeded launch month projections by 40%"
    },
    quote: {
      text: "We finally have a store that matches the quality of our product. The conversion rate from launch was beyond our expectations.",
      author: "Michael R.",
      role: "Co-founder, Wellness Brand"
    }
  }
];



// AI x ecommerce articles first (newest), then the core CRO articles.
// Read times are calculated from each article's text so they stay accurate as posts are edited.
export const blogArticles: BlogArticle[] = [...aiArticlesPart1, ...aiArticlesPart2, ...coreArticles].map(
  (article) => ({ ...article, readTime: estimateReadTime(article) }),
);


export const retainerTiers = [
  {
    id: "starter",
    name: "Starter Retainer",
    description: "For newly launched or early-stage brands",
    features: [
      "Ongoing Shopify support",
      "Monthly CRO improvements",
      "Speed & UX fixes",
      "Priority support"
    ],
    popular: false
  },
  {
    id: "growth",
    name: "Growth Retainer",
    description: "For scaling brands with traffic but low conversion",
    features: [
      "Dedicated monthly hours",
      "CRO roadmap & experiments",
      "App optimisation",
      "Monthly performance review"
    ],
    popular: true
  },
  {
    id: "fractional",
    name: "Fractional Shopify Product Team",
    description: "For brands that want ownership, not vendors",
    features: [
      "Deep store ownership",
      "Strategic roadmap",
      "Weekly strategy calls",
      "Execution across CRO, UX, apps, speed"
    ],
    popular: false
  }
];

export const stats = [
  {
    value: "0.54% → 1.2%",
    label: "conversion rate in 90 days"
  },
  {
    value: "100%",
    label: "revenue growth in 3 months"
  },
  {
    value: "50–100 hrs",
    label: "high-touch monthly retainers / brand"
  }
];
