import type { BlogArticle } from "@shared/schema";

// AI x ecommerce content cluster, part 2.

const PUBLISHED = "2026-11-28";
const AUTHOR = "TwoClicks Media team";

const SRC = {
  shopifyAiSearch: {
    title: "Shopify: AI-referred shoppers convert better and spend more (2026)",
    url: "https://www.shopify.com/enterprise/blog/ai-search-insights",
  },
  shopifyGeo: {
    title: "Shopify: Generative engine optimization guide",
    url: "https://www.shopify.com/enterprise/blog/generative-engine-optimization",
  },
  geoPaper: {
    title: "Aggarwal et al., GEO: Generative Engine Optimization (KDD 2024)",
    url: "https://arxiv.org/abs/2311.09735",
  },
  openaiBots: { title: "OpenAI: Overview of OpenAI crawlers", url: "https://platform.openai.com/docs/bots" },
  googleProductSchema: {
    title: "Google Search Central: Product structured data",
    url: "https://developers.google.com/search/docs/appearance/structured-data/product",
  },
  googleMerchantListing: {
    title: "Google Search Central: Merchant listing structured data",
    url: "https://developers.google.com/search/docs/appearance/structured-data/merchant-listing",
  },
  shopifySidekick: { title: "Shopify: Sidekick", url: "https://www.shopify.com/sidekick" },
  shopifyWinter26: {
    title: "Shopify: Winter '26 Edition",
    url: "https://www.shopify.com/news/winter-26-edition-renaissance",
  },
  shopifyAi: { title: "Shopify: AI tools for commerce", url: "https://www.shopify.com/ai" },
  shopifyRobots: {
    title: "Shopify Help Center: Editing robots.txt.liquid",
    url: "https://help.shopify.com/en/manual/promoting-marketing/seo/editing-robots-txt",
  },
  llmsTxt: { title: "llms.txt proposal", url: "https://llmstxt.org/" },
  shopifyUcp: { title: "Shopify: Universal Commerce Protocol", url: "https://www.shopify.com/ucp" },
};

export const aiArticlesPart2: BlogArticle[] = [
  // 6 ─────────────────────────────────────────────────────── BEST AI TOOLS
  {
    id: "ai-6",
    slug: "best-ai-tools-for-shopify",
    title: "The best AI tools for Shopify stores in 2026, by use case",
    metaTitle: "Best AI Tools for Shopify Stores in 2026 (By Use Case)",
    metaDescription:
      "The AI tools worth using on a Shopify store in 2026, grouped by job: analytics, CRO testing, search, personalisation, support, email, reviews and content.",
    summary:
      "There are thousands of 'AI' Shopify apps. Here's how we'd build an AI stack for a DTC brand, organised by the job each tool does, with what to look for and what to avoid.",
    category: "ai",
    readTime: "11 min read",
    primaryKeyword: "best AI tools for Shopify",
    keywords: [
      "AI tools for Shopify",
      "Shopify AI apps",
      "AI for ecommerce",
      "AI chatbot for Shopify",
      "AI product descriptions Shopify",
    ],
    datePublished: PUBLISHED,
    author: AUTHOR,
    keyTakeaways: [
      "Start with what Shopify already includes: Sidekick and Shopify's built-in AI features cost nothing extra and cover a lot of ground.",
      "Choose tools by bottleneck, not by hype. A store with poor product pages needs content and CRO tools before personalisation.",
      "Every app adds code. Check each tool's impact on page speed and remove what doesn't earn its keep.",
      "Features and pricing change fast. Treat this as a map of categories and examples, and check current details before installing.",
    ],
    content: [
      "Search the Shopify App Store for 'AI' and you'll get thousands of results. Most DTC brands don't need most of them. What they need is a small stack where each tool solves a specific bottleneck: understanding customers, helping them find the right product, answering their questions, or bringing them back.",
      "Below is how we think about an AI stack for a Shopify brand, by use case. The tools named are well-established examples in each category, not paid placements. Always check current features, pricing and performance impact for your store.",
    ],
    sections: [
      {
        heading: "1. Built into Shopify: Sidekick and Shopify's AI features",
        paragraphs: [
          "Before installing anything, use what you already pay for. Sidekick, Shopify's AI assistant, is included with Shopify plans (features and limits vary by plan). It can answer questions about your store data, write ShopifyQL reports, help edit your theme, generate images and take actions in your admin, within your staff permissions.",
          "Shopify's earlier generative features for writing product descriptions, emails and FAQ content now sit alongside Sidekick. For most small brands, this covers basic content and reporting needs.",
        ],
      },
      {
        heading: "2. Analytics and insight",
        bullets: [
          "Microsoft Clarity (free): heatmaps and session recordings with AI-generated summaries. A great first CRO research tool.",
          "Attribution and profit analytics platforms such as Triple Whale and Lifetimely add AI assistants that answer questions about marketing performance and customer lifetime value.",
          "What to look for: answers you can trace back to the underlying data, not just confident summaries.",
        ],
      },
      {
        heading: "3. A/B testing and CRO",
        bullets: [
          "Shopify-native testing tools such as Shoplift (theme and page testing) and Intelligems (price, shipping and offer testing) are popular with DTC brands. Several use AI to suggest tests or speed up analysis.",
          "What to look for: proper statistics, clear sample-size guidance, and minimal flicker or speed impact.",
          "Avoid: tools that change your site automatically with no visible hypothesis.",
        ],
      },
      {
        heading: "4. On-site search and product discovery",
        bullets: [
          "AI search apps (for example Searchanise, Boost AI Search & Filter, or Algolia for larger catalogs) understand natural-language queries, synonyms and typos.",
          "Best for: catalogs with more than a few dozen products, or products with many attributes.",
          "What to look for: merchandising controls, a 'zero results' report, and analytics on search conversion.",
        ],
      },
      {
        heading: "5. Personalisation and recommendations",
        bullets: [
          "Recommendation and personalisation platforms such as Rebuy and Nosto use AI to power 'frequently bought together', cart upsells and personalised product grids.",
          "Best for: stores with enough traffic and catalog depth for recommendations to matter.",
          "Watch out for: stacking several upsell apps, which slows the store and annoys shoppers.",
        ],
      },
      {
        heading: "6. Customer support and AI chat",
        bullets: [
          "Helpdesks such as Gorgias offer AI agents that can answer order-status, shipping and product questions and take simple actions.",
          "The key to success is training data: connect your policies, product data and past tickets, and set clear hand-off rules to a human.",
          "Avoid: generic chatbots that can't access your order or product data. Wrong answers cost more than no answer.",
        ],
      },
      {
        heading: "7. Email and SMS",
        bullets: [
          "Klaviyo, the most common email and SMS platform for Shopify DTC brands, includes AI features for segment building, subject lines, send-time optimisation and predictive analytics such as expected next order date.",
          "What to look for: predictive metrics you can turn into flows (for example, a winback triggered before the predicted churn date).",
        ],
      },
      {
        heading: "8. Reviews and social proof",
        bullets: [
          "Review platforms such as Judge.me, Okendo and Yotpo now offer AI review summaries and topic tagging, so shoppers can quickly see what reviewers say about fit, quality or results.",
          "These matter for AI search too: review content that renders in your page HTML is evidence AI assistants can read.",
        ],
      },
      {
        heading: "9. Content and creative",
        bullets: [
          "General AI assistants (ChatGPT, Claude, Gemini) are effective for drafting product descriptions, buying guides and ad variations when you give them your research and brand voice.",
          "AI image tools help with lifestyle backgrounds and variations, but keep product imagery accurate. Misleading images increase returns.",
        ],
      },
      {
        heading: "How to choose: a simple framework",
        steps: [
          "Identify your biggest funnel leak (traffic quality, product page, cart, checkout, retention).",
          "Pick one tool that targets that leak, and set a success metric before installing.",
          "Measure page speed before and after installing it.",
          "Review after 30 to 60 days and remove it if it hasn't earned its place.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the best free AI tool for Shopify?",
        answer:
          "Shopify's own Sidekick is included with Shopify plans, and Microsoft Clarity is free for heatmaps and session recordings with AI summaries. Together they cover reporting, content help and CRO research at no extra cost.",
      },
      {
        question: "Do AI apps slow down Shopify stores?",
        answer:
          "Many apps add JavaScript to your storefront, which can slow it down. Check speed before and after installing any app, and remove apps you're not actively using.",
      },
      {
        question: "Should I add an AI chatbot to my Shopify store?",
        answer:
          "Only if it can access accurate order, product and policy data and hand off to a human when needed. A chatbot that gives wrong answers damages trust and conversion.",
      },
    ],
    sources: [SRC.shopifySidekick, SRC.shopifyWinter26, SRC.shopifyAi, { title: "Microsoft Clarity", url: "https://clarity.microsoft.com/" }],
    relatedSlugs: [
      "shopify-sidekick-for-cro",
      "ai-conversion-rate-optimization-shopify",
      "ai-personalization-shopify-playbook",
      "shopify-apps-improve-conversion",
    ],
  },

  // 7 ───────────────────────────────────────────── PRODUCT PAGES AI CITES
  {
    id: "ai-7",
    slug: "shopify-product-pages-ai-assistants-cite",
    title: "How to write Shopify product pages that AI assistants cite",
    metaTitle: "How to Write Product Pages That ChatGPT and AI Cite",
    metaDescription:
      "A practical template for Shopify product pages that AI assistants can read, quote and recommend: titles, attributes, FAQs, reviews and Product structured data.",
    summary:
      "AI assistants recommend products they can describe confidently. Here's a product page template that gives ChatGPT, Gemini and Perplexity exactly what they need, and converts humans better too.",
    category: "ai",
    readTime: "10 min read",
    primaryKeyword: "product page optimization for AI search",
    keywords: [
      "AI product descriptions",
      "product page SEO Shopify",
      "Product schema Shopify",
      "optimize product pages for ChatGPT",
      "ecommerce product content for AI",
    ],
    datePublished: PUBLISHED,
    author: AUTHOR,
    stats: [
      { value: "Up to 40%", label: "visibility lift in AI answers from adding statistics, quotes and citations", source: "Aggarwal et al., KDD 2024" },
    ],
    keyTakeaways: [
      "Write for questions, not adjectives: every product page should answer who it's for, what it's made of, how it fits or works, and how it compares.",
      "Put facts in text, not only in images or hidden tabs, so crawlers can read them.",
      "Mirror the same facts in Product structured data and your Shopify catalog fields.",
      "Reviews with specific details are evidence AI assistants use. Make them crawlable.",
    ],
    content: [
      "Most product pages are written to look good, not to be understood. A beautiful hero image, a poetic paragraph and a size chart buried in a pop-up might work for a human who's already sold on the brand. For an AI assistant deciding whether your product fits a shopper's question, it's almost empty.",
      "The good news is that the product page an AI can cite is also the product page that converts better for humans: specific, scannable and honest. Here's the template we use.",
    ],
    sections: [
      {
        heading: "Why AI assistants skip vague product pages",
        paragraphs: [
          "When ChatGPT or Perplexity answers 'best merino base layer for skiing under $100', it needs to confirm several facts: material, weight or warmth, intended use, price and availability. If your page says 'our softest layer yet, made for adventure', the assistant can't verify any of them, so it names a competitor whose page can.",
          "Research on generative engines found that content with specific statistics, quotations and citations is more likely to appear in AI answers. Product pages follow the same rule: specific beats impressive.",
        ],
      },
      {
        heading: "The AI-ready product page template",
        subsections: [
          {
            heading: "1. A descriptive product title",
            paragraphs: [
              "Format: [Brand name] [Product type] – [key attribute], [key attribute]. For example: 'Merino Base Layer Top – 200gsm, Midweight, Women's'. You can keep a short brand-style name in the design and still use a descriptive title for SEO and feeds.",
            ],
          },
          {
            heading: "2. A one-paragraph summary answer",
            paragraphs: [
              "Open the description with two or three sentences that say what it is, who it's for and why it's different, in plain language. This is the passage most likely to be quoted.",
            ],
          },
          {
            heading: "3. A specs block in text",
            bullets: [
              "Materials and percentages, dimensions, weight, capacity, ingredients with amounts",
              "Fit or sizing guidance in words, not only a chart image",
              "Care, compatibility and what's included in the box",
              "Certifications, with the certifying body named",
            ],
          },
          {
            heading: "4. 'Best for' and 'not ideal for'",
            paragraphs: [
              "Say clearly who the product suits and who should choose something else. This honesty helps AI assistants match the product to the right question, and it reduces returns.",
            ],
          },
          {
            heading: "5. A short product FAQ",
            paragraphs: [
              "Add four to six questions drawn from real support tickets and reviews, phrased the way customers ask them. Answer each in one to three sentences.",
            ],
          },
          {
            heading: "6. Shipping, returns and guarantees near the buy button",
            paragraphs: [
              "State delivery times, shipping costs and the return window in text on the page. AI agents compare these directly, and so do humans.",
            ],
          },
          {
            heading: "7. Crawlable, detailed reviews",
            paragraphs: [
              "Make sure review text appears in the page's HTML, not only after a widget loads. Encourage reviewers to mention specifics like fit, results and use case.",
            ],
          },
        ],
      },
      {
        heading: "Structured data: say it twice, in code",
        paragraphs: [
          "Product structured data (schema.org) tells search engines and AI systems the key facts in a machine-readable format. Most Shopify themes output basic Product markup, but it's often incomplete.",
        ],
        bullets: [
          "Include name, description, image, brand, SKU and GTIN where available.",
          "Include an Offer with price, priceCurrency, availability and URL, for every variant.",
          "Add aggregateRating and review if you have genuine reviews.",
          "Add shipping details and your merchant return policy, which Google supports for merchant listings.",
          "Test with Google's Rich Results Test and fix warnings.",
        ],
      },
      {
        heading: "Your Shopify catalog is a product page too",
        paragraphs: [
          "AI shopping channels connected through Shopify draw on your catalog data, not just your page design. Fill in product type and category, variant options, barcodes, and metafields for important attributes. Keep your Google Merchant Center feed in sync and free of errors.",
        ],
      },
      {
        heading: "Before and after: a quick example",
        paragraphs: [
          "Before: 'The Cloud Tee. Impossibly soft. Your new favourite.'",
          "After: 'The Cloud Tee is a midweight 180gsm t-shirt made from 100% GOTS-certified organic cotton, with a relaxed fit that runs true to size. Best for everyday wear and layering; if you want a fitted look, size down. Machine washable at 30°C, pre-shrunk to under 3% shrinkage.'",
          "The second version answers five shopper questions in three sentences, and every one of them is something an AI assistant can quote.",
        ],
      },
    ],
    checklist: [
      "Descriptive title with key attributes",
      "Two-to-three sentence summary at the top of the description",
      "Specs block in text, including sizing guidance",
      "'Best for' and 'not ideal for' guidance",
      "Product FAQ from real customer questions",
      "Shipping, returns and guarantees stated near the buy button",
      "Review text present in the page HTML",
      "Complete Product structured data, validated",
      "Catalog fields, metafields and Merchant Center feed complete",
    ],
    faqs: [
      {
        question: "Should I use AI to write my product descriptions?",
        answer:
          "AI is useful for drafting consistent, attribute-rich descriptions at scale, but a human should check every fact, especially sizing, ingredients and claims. Inaccurate descriptions increase returns and damage trust with both shoppers and AI systems.",
      },
      {
        question: "How long should a product description be?",
        answer:
          "Long enough to answer the questions customers actually ask. For most products that means a short summary, a specs block, best-for guidance and a few FAQs, often 200 to 500 words, presented in scannable sections.",
      },
      {
        question: "Does Shopify add Product schema automatically?",
        answer:
          "Most Shopify themes output basic Product structured data, but it is often missing fields such as GTIN, brand, reviews, shipping and returns. Check yours with Google's Rich Results Test.",
      },
    ],
    sources: [SRC.geoPaper, SRC.googleProductSchema, SRC.googleMerchantListing, SRC.shopifyGeo],
    relatedSlugs: [
      "get-shopify-products-recommended-by-chatgpt",
      "is-your-shopify-store-invisible-to-ai-checklist",
      "agentic-commerce-shopify-ai-shopping-agents",
    ],
  },

  // 8 ──────────────────────────────────────────────── AI PERSONALIZATION
  {
    id: "ai-8",
    slug: "ai-personalization-shopify-playbook",
    title: "AI personalization on Shopify: a practical playbook for DTC brands",
    metaTitle: "AI Personalization on Shopify: A Practical DTC Playbook",
    metaDescription:
      "How DTC brands can use AI personalization on Shopify without an enterprise budget: what to personalise first, data you need, tools, and how to measure the lift.",
    summary:
      "Personalisation used to need an enterprise budget. AI has made it accessible to DTC brands, but only if you start in the right places. Here's the order we recommend.",
    category: "ai",
    readTime: "9 min read",
    primaryKeyword: "AI personalization ecommerce",
    keywords: [
      "AI personalization Shopify",
      "personalized product recommendations",
      "AI product recommendations Shopify",
      "ecommerce personalization",
      "Shopify personalization apps",
    ],
    datePublished: PUBLISHED,
    author: AUTHOR,
    keyTakeaways: [
      "Personalisation only works with enough traffic and clean data. Start with simple, high-traffic touchpoints.",
      "The best first wins are usually returning-visitor experiences, cart recommendations and email and SMS flows.",
      "Always test personalisation against a control group. 'Personalised' doesn't automatically mean better.",
      "Respect privacy: use first-party data, be transparent, and honour consent choices.",
    ],
    content: [
      "AI personalisation promises a unique store for every shopper. In practice, most DTC brands get more from a few well-chosen personalised moments than from trying to personalise everything. The trick is knowing which moments matter and having the data to back them.",
      "This playbook is for Shopify brands doing roughly $500k to $20m a year who want the benefits of personalisation without enterprise complexity.",
    ],
    sections: [
      {
        heading: "What AI personalisation actually means on Shopify",
        paragraphs: [
          "At its simplest, personalisation means showing different content, products or offers based on what you know about a visitor: where they came from, what they've viewed, what they've bought and how they behave. AI helps by predicting which products or messages are most likely to be relevant, and by doing it automatically at scale.",
        ],
      },
      {
        heading: "Do you have enough data?",
        bullets: [
          "Traffic: recommendation models need volume. Low-traffic stores get more from good merchandising rules than from machine learning.",
          "Catalog: personalisation matters most with dozens or hundreds of products. With five products, focus on the product page instead.",
          "Clean data: consistent product types, tags and collections make recommendations far better.",
          "Identity: email and SMS sign-ups let you recognise returning shoppers across visits and channels.",
        ],
      },
      {
        heading: "Where to personalise first, in order",
        steps: [
          "Email and SMS flows: browse abandonment, cart abandonment and post-purchase flows with dynamic product blocks. High impact and low risk.",
          "Cart and post-add-to-cart recommendations: complementary products based on what's in the cart.",
          "Returning visitors: 'continue where you left off', recently viewed products and replenishment reminders for consumables.",
          "Product page recommendations: 'frequently bought together' and 'similar products' based on behaviour.",
          "Traffic-source landing experiences: matching the hero message to the ad or campaign that brought the visitor.",
          "Personalised collection sorting and search ranking for stores with large catalogs.",
        ],
      },
      {
        heading: "Tools to consider",
        bullets: [
          "Recommendation and personalisation apps such as Rebuy, Nosto or Shopify's own Search & Discovery app for recommendation rules.",
          "Klaviyo's predictive analytics for timing flows around expected next order date and churn risk.",
          "AI search apps that personalise search ranking for large catalogs.",
          "Each app adds code, so measure page speed impact and avoid stacking overlapping tools.",
        ],
      },
      {
        heading: "How to measure personalisation properly",
        paragraphs: [
          "The most common mistake is switching on personalisation and crediting it with every sale that touches a recommendation widget. That overstates impact. Instead, hold out a control group that sees the non-personalised experience and compare conversion rate, average order value and revenue per visitor between the two.",
        ],
        bullets: [
          "Run holdout tests for at least two full business cycles.",
          "Measure revenue per visitor, not only clicks on recommendations.",
          "Watch for cannibalisation: recommendations that move sales around without growing them.",
        ],
      },
      {
        heading: "Privacy and trust",
        paragraphs: [
          "Personalisation should feel helpful, not creepy. Use first-party data you've collected with consent, follow your cookie and consent settings, and avoid referencing sensitive behaviour directly. A clear privacy policy and easy preference controls build the trust that makes personalisation work.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is AI personalisation worth it for small Shopify stores?",
        answer:
          "Start with personalised email and SMS flows and simple cart recommendations, which work at almost any size. Full on-site personalisation usually pays off once you have meaningful traffic and a broad catalog.",
      },
      {
        question: "What is the easiest personalisation to set up on Shopify?",
        answer:
          "Abandoned browse and cart flows with dynamic product content, plus 'frequently bought together' recommendations in the cart. Both can be live within a day using common apps.",
      },
      {
        question: "How do I know if personalisation is working?",
        answer:
          "Compare a personalised group against a control group that doesn't see personalisation, and measure revenue per visitor and conversion rate, not just recommendation clicks.",
      },
    ],
    sources: [SRC.shopifyAi, { title: "Shopify: Search & Discovery app", url: "https://apps.shopify.com/search-and-discovery" }],
    relatedSlugs: [
      "ai-conversion-rate-optimization-shopify",
      "best-ai-tools-for-shopify",
      "cro-experiments-increase-revenue",
    ],
  },

  // 9 ─────────────────────────────────────────── INVISIBLE TO AI CHECKLIST
  {
    id: "ai-9",
    slug: "is-your-shopify-store-invisible-to-ai-checklist",
    title: "Is your Shopify store invisible to AI? A 20-point checklist",
    metaTitle: "Is Your Shopify Store Invisible to AI? 20-Point Checklist",
    metaDescription:
      "Can ChatGPT, Perplexity and Google AI find and recommend your Shopify store? A 20-point AI visibility checklist covering access, data, content and trust.",
    summary:
      "Run this 20-point checklist to find out whether AI assistants can actually find, read and recommend your Shopify store, and what to fix first.",
    category: "ai",
    readTime: "8 min read",
    primaryKeyword: "AI visibility checklist",
    keywords: [
      "AI search visibility",
      "Shopify AI SEO checklist",
      "AI search audit",
      "LLM visibility ecommerce",
      "robots.txt AI crawlers",
    ],
    datePublished: PUBLISHED,
    author: AUTHOR,
    stats: [
      { value: "8x+", label: "growth in AI chatbot referrals to Shopify stores, year over year", source: "Shopify, Q1 2026" },
    ],
    keyTakeaways: [
      "AI visibility fails in four places: access, data, content and trust. Check them in that order.",
      "The fastest fixes are usually in access and data: robots.txt, crawlable content and complete structured data.",
      "Test it directly: ask AI assistants the questions your customers ask and record whether you're named.",
    ],
    content: [
      "Many Shopify brands are invisible to AI assistants without knowing it. A blocked crawler, product details that only load in a pop-up, or a catalog with vague titles can be enough to keep you out of every ChatGPT answer in your category.",
      "Use this checklist to audit your store in an afternoon. Each item includes what to check and why it matters.",
    ],
    sections: [
      {
        heading: "Part 1: Access (can AI crawlers reach you?)",
        steps: [
          "Your robots.txt allows OAI-SearchBot (ChatGPT search), PerplexityBot and Googlebot. Check yourstore.com/robots.txt.",
          "You've made a deliberate decision about GPTBot (training) and Google-Extended (Gemini training), rather than blocking or allowing by accident.",
          "Product descriptions, prices and reviews appear in the raw HTML ('View page source'), not only after scripts run.",
          "Important information isn't hidden behind click-to-open tabs, pop-ups or images of text.",
          "Pages load quickly on mobile, with no bot-blocking walls or aggressive interstitials for crawlers.",
        ],
      },
      {
        heading: "Part 2: Data (can AI understand your products?)",
        steps: [
          "Product titles include the product type and key attributes, not just a brand name.",
          "Product structured data includes name, brand, image, SKU or GTIN, price, currency and availability for every variant.",
          "Reviews and ratings are included in structured data where genuine reviews exist.",
          "Shipping details and return policy are stated in text and in structured data.",
          "Your Shopify catalog has correct product types, categories, barcodes and attribute metafields, and your Merchant Center feed has no errors.",
        ],
      },
      {
        heading: "Part 3: Content (do you answer buying questions?)",
        steps: [
          "Each core category has at least one honest buying guide or comparison page.",
          "Key product and collection pages include FAQs written in customers' own words.",
          "Your content includes specific facts and sourced statistics, not only adjectives.",
          "Your About page clearly states who you are, what you sell, where you ship and what makes you different.",
          "Headings are phrased as questions or clear topics, with a direct answer underneath.",
        ],
      },
      {
        heading: "Part 4: Trust (do other sources agree?)",
        steps: [
          "You have a steady flow of recent, detailed reviews.",
          "Your brand appears in at least a few independent reviews, roundups or comparison articles.",
          "Customers talk about you in communities such as Reddit or niche forums.",
          "Your prices, policies and claims are consistent across your site, marketplaces and press.",
          "You track AI referral traffic and run a monthly check of 20+ buying prompts across ChatGPT, Perplexity and Gemini.",
        ],
      },
      {
        heading: "How to score your store",
        paragraphs: [
          "Give yourself one point per item. 16 to 20 means your foundations are strong; focus on corroboration and content depth. 10 to 15 means there are clear gaps; fix access and data first because they're fastest. Below 10 means AI assistants are likely skipping you; start with Part 1 today.",
        ],
      },
      {
        heading: "What about llms.txt?",
        paragraphs: [
          "llms.txt is a proposed standard for a plain-text file that summarises your site for language models. It's cheap to add, but as of today there's little public evidence that major AI search products rely on it. Treat it as optional, and prioritise the 20 items above.",
        ],
      },
    ],
    faqs: [
      {
        question: "How do I check if ChatGPT can see my website?",
        answer:
          "Check that your robots.txt allows OAI-SearchBot, confirm your content appears in the page's raw HTML, then ask ChatGPT with search enabled about your brand and products and see whether it cites your pages.",
      },
      {
        question: "Does Shopify block AI crawlers by default?",
        answer:
          "Shopify's default robots.txt is generally crawler-friendly, but apps, themes or manual edits can change it. Check your live robots.txt, and use the robots.txt.liquid template to make changes.",
      },
      {
        question: "Do I need an llms.txt file?",
        answer:
          "It's optional. There's limited evidence that major AI search tools use it today. Crawl access, structured data and clear content matter much more.",
      },
    ],
    sources: [SRC.openaiBots, SRC.shopifyRobots, SRC.googleProductSchema, SRC.llmsTxt, SRC.shopifyAiSearch],
    relatedSlugs: [
      "get-shopify-products-recommended-by-chatgpt",
      "shopify-product-pages-ai-assistants-cite",
      "geo-vs-seo-ecommerce",
    ],
  },

  // 10 ──────────────────────────────────────────────── SIDEKICK FOR CRO
  {
    id: "ai-10",
    slug: "shopify-sidekick-for-cro",
    title: "Shopify Sidekick for CRO: how to use Shopify's AI assistant to grow conversion",
    metaTitle: "Shopify Sidekick for CRO: Use Shopify AI to Grow Sales",
    metaDescription:
      "How to use Shopify Sidekick for conversion rate optimisation: funnel reports, product content, theme changes, and the prompts we use with DTC brands.",
    summary:
      "Sidekick is included with your Shopify plan and can now write reports, edit your theme and take actions in your admin. Here's how to use it as a practical CRO assistant, with prompts.",
    category: "ai",
    readTime: "9 min read",
    primaryKeyword: "Shopify Sidekick",
    keywords: [
      "Shopify Sidekick CRO",
      "Shopify AI assistant",
      "Shopify Magic",
      "ShopifyQL reports",
      "Shopify AI features",
    ],
    datePublished: PUBLISHED,
    author: AUTHOR,
    stats: [
      { value: "$0", label: "extra cost: Sidekick is included with Shopify plans (limits vary by plan)", source: "Shopify" },
    ],
    keyTakeaways: [
      "Sidekick is included with Shopify plans, with features and limits that vary by plan, and it works inside your admin with your staff permissions.",
      "Its biggest CRO value is speed of insight: plain-language questions turned into ShopifyQL reports.",
      "Use it to draft product content and theme changes, but review everything before publishing.",
      "Pair Sidekick's quantitative answers with qualitative research (reviews, recordings) for real CRO decisions.",
    ],
    content: [
      "Most founders still think of Shopify's AI as a product description writer. That was Shopify Magic a couple of years ago. Sidekick, Shopify's AI assistant, has grown into something more useful for conversion work: it can query your store data, build reports, help edit your theme and take actions in your admin.",
      "Here's how we use Sidekick as part of a CRO process, including example prompts you can copy.",
    ],
    sections: [
      {
        heading: "What Sidekick can do in 2026",
        bullets: [
          "Answer questions about your store using your Shopify data, respecting staff permissions.",
          "Write ShopifyQL queries and reports, including web performance and payments data.",
          "Help edit your theme from a plain-language description, as part of Shopify's Winter '26 Edition updates.",
          "Draft product descriptions, emails, FAQs and other content.",
          "Generate images and take admin actions such as creating customers or discounts.",
          "Work in the Shopify mobile app, so you can ask questions on the go.",
        ],
        paragraphs: [
          "Features roll out over time and vary by plan and region, so check what's available in your own admin.",
        ],
      },
      {
        heading: "Using Sidekick for conversion research",
        paragraphs: [
          "Good CRO starts with knowing where the funnel leaks. Sidekick makes these questions fast to answer:",
        ],
        bullets: [
          "'Show me conversion rate by device for the last 90 days, compared with the previous 90 days.'",
          "'Which landing pages had the most sessions but the lowest conversion rate last month?'",
          "'What percentage of sessions reached checkout but didn't complete an order, by device?'",
          "'Which products have the highest views but lowest add-to-cart rate?'",
          "'Compare returning vs new customer conversion rate and average order value this quarter.'",
          "'Show sessions and orders where the referrer was chatgpt.com or perplexity.ai.'",
        ],
      },
      {
        heading: "Using Sidekick to fix what you find",
        subsections: [
          {
            heading: "Product content",
            paragraphs: [
              "Ask Sidekick to rewrite a product description in a specific structure: a short summary, a specs list, 'best for' guidance and an FAQ. Give it the facts and your brand voice, and check every claim before publishing.",
            ],
          },
          {
            heading: "Theme and page changes",
            paragraphs: [
              "Describe a change such as 'add a shipping and returns summary under the add-to-cart button on product pages'. Work on a duplicate theme, preview on mobile, and test important changes with a proper A/B test rather than switching them on for everyone.",
            ],
          },
          {
            heading: "Offers and discounts",
            paragraphs: [
              "Sidekick can set up discounts quickly, which is useful for testing offers, but plan the test first: who sees it, for how long, and what you'll measure.",
            ],
          },
        ],
      },
      {
        heading: "Where Sidekick isn't enough",
        bullets: [
          "It tells you what is happening in your data, not why. Pair it with session recordings, reviews and surveys.",
          "It doesn't replace A/B testing. Use a proper testing tool for changes that matter.",
          "It works within Shopify's data. Ad platform, email and attribution data live elsewhere.",
          "AI-generated content and code still need human review for accuracy, brand and performance.",
        ],
      },
      {
        heading: "A weekly 20-minute Sidekick CRO routine",
        steps: [
          "Ask for last week's conversion rate by device and traffic source, versus the previous week.",
          "Ask for the five products with the biggest drop in add-to-cart rate.",
          "Ask for the landing pages with the most sessions and below-average conversion.",
          "Pick one issue, watch five session recordings on that page, and write a hypothesis.",
          "Use Sidekick to draft the fix on a duplicate theme, and queue it for testing.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is Shopify Sidekick free?",
        answer:
          "Sidekick is included with Shopify plans at no extra cost, though features and usage limits vary by plan.",
      },
      {
        question: "What's the difference between Shopify Magic and Sidekick?",
        answer:
          "Shopify Magic was the name for Shopify's generative AI features, such as writing product descriptions. Sidekick is Shopify's AI assistant that works across your admin, answers questions about your data and takes actions.",
      },
      {
        question: "Can Sidekick run A/B tests?",
        answer:
          "Sidekick helps with analysis, content and making changes, but for reliable A/B tests you should use a dedicated testing tool with proper statistics.",
      },
    ],
    sources: [SRC.shopifySidekick, SRC.shopifyWinter26, SRC.shopifyAi],
    relatedSlugs: [
      "ai-conversion-rate-optimization-shopify",
      "best-ai-tools-for-shopify",
      "shopify-conversion-rate-benchmarks-2026",
    ],
  },
];
