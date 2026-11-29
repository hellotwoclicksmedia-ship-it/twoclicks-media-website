import type { BlogArticle } from "@shared/schema";

// Core Shopify CRO articles (first published January 2026, expanded November 2026).
// Sources are cited inline as [anchor](url); internal links point to related guides.

const PUBLISHED = "2026-01-08";
const UPDATED = "2026-11-29";
const AUTHOR = "TwoClicks Media team";

const URL = {
  baymard: "https://baymard.com/blog/cart-abandonment-rate-statistics",
  contentsquare: "https://www.shopify.com/blog/mobile-vs-desktop-conversion-rates",
  webPerf: "https://help.shopify.com/en/manual/online-store/web-performance/web-performance-reports",
  cwvThresholds: "https://web.dev/articles/defining-core-web-vitals-thresholds",
  pageExperience: "https://developers.google.com/search/docs/appearance/page-experience",
  psi: "https://pagespeed.web.dev/",
  clarity: "https://clarity.microsoft.com/",
  searchDiscovery: "https://apps.shopify.com/search-and-discovery",
  sidekick: "https://www.shopify.com/sidekick",
};

export const coreArticles: BlogArticle[] = [
  // ───────────────────────────────────────────── WHY CONVERSION RATE IS LOW
  {
    id: "1",
    slug: "why-shopify-conversion-rate-low",
    title: "Why your Shopify conversion rate is low (and how to fix it)",
    metaTitle: "Why Your Shopify Conversion Rate Is Low (and How to Fix It)",
    metaDescription:
      "Why Shopify stores convert poorly, how to diagnose yours in an afternoon, and which fixes to make first. A practical guide from a Shopify CRO agency.",
    summary:
      "Low conversion is rarely one big problem. It's usually five or six small leaks. Here's how to find yours, and the order we fix them in.",
    category: "conversion",
    readTime: "11 min read",
    primaryKeyword: "Shopify conversion rate low",
    keywords: [
      "why is my Shopify conversion rate low",
      "improve Shopify conversion rate",
      "Shopify CRO",
      "increase Shopify sales",
      "ecommerce conversion rate",
    ],
    datePublished: PUBLISHED,
    dateModified: UPDATED,
    author: AUTHOR,
    stats: [
      { value: "~70%", label: "average online cart abandonment rate across dozens of studies", source: "Baymard Institute", sourceUrl: "https://baymard.com/blog/cart-abandonment-rate-statistics" },
      { value: "35%", label: "potential conversion lift for large ecommerce sites from better checkout design", source: "Baymard Institute", sourceUrl: "https://baymard.com/research/checkout-usability" },
      { value: "270%", label: "higher purchase likelihood for a product with five reviews vs none", source: "Spiegel Research Center", sourceUrl: "https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales" },
    ],
    keyTakeaways: [
      "Before fixing anything, confirm the problem: compare conversion by device and traffic source, not one blended number.",
      "Most low-converting stores share the same leaks: an unclear value proposition, thin product pages, weak trust, surprise costs, slow mobile pages and checkout friction.",
      "Extra costs revealed late (shipping, taxes and fees) are the most common reason shoppers abandon their carts.",
      "Fix in order of revenue at stake: find the biggest drop-off on your highest-traffic segment and start there.",
    ],
    content: [
      "Most DTC brands focus on traffic. They pour money into ads, influencers and SEO. But traffic without conversion is just expensive window shopping, and every point of conversion rate you add makes all of that spend work harder.",
      "After years of auditing Shopify stores, we see the same patterns again and again. The good news: most of them are fixable without a redesign.",
      "This guide covers how to tell whether your conversion rate is actually low, the seven most common causes, how to diagnose your own store in an afternoon, and the order we fix things in.",
    ],
    sections: [
      {
        heading: "First, check whether your conversion rate is actually low",
        paragraphs: [
          "There's no universal 'good' conversion rate. A store selling $25 consumables to repeat customers should convert very differently from one selling $900 furniture to cold traffic. Credible datasets put a typical Shopify store somewhere around 1.4% to 3%, but [the benchmarks vary a lot depending on who measures them](/learning/shopify-conversion-rate-benchmarks-2026).",
          "Device matters too. Contentsquare's 2026 data, [cited by Shopify](" + URL.contentsquare + "), shows desktop converting at around 3.4% on average against about 2.0% on mobile, so a store with mostly mobile traffic will naturally post a lower blended number.",
          "Before you decide your store has a problem, break the number down:",
        ],
        bullets: [
          "By device: mobile, desktop and tablet.",
          "By traffic source: paid social, search, email, direct, and AI assistants such as ChatGPT.",
          "By visitor type: new versus returning.",
          "Over time: compare the last 3, 6 and 12 months, adjusting for sales and seasonality.",
        ],
      },
      {
        heading: "Check your tracking and traffic quality",
        paragraphs: [
          "Make sure the number is real before you change the site. We regularly find 'low conversion' that turns out to be a measurement or traffic problem.",
        ],
        bullets: [
          "Bot and spam traffic inflates sessions and drags conversion rate down. Look for sudden spikes with almost no engagement.",
          "Broken tracking, such as duplicate or missing purchase events, or a consent banner that stops analytics from firing, distorts the orders side.",
          "Traffic mix changes the baseline. If you've scaled cold paid social, a falling blended rate is expected. Judge each channel on its own numbers.",
          "Landing page mismatch costs sales. Ads that promise one thing and land on a generic homepage convert poorly.",
        ],
      },
      {
        heading: "1. Your value proposition isn't clear above the fold",
        paragraphs: [
          "Visitors decide in seconds whether they're in the right place. In the first screen they need to understand what you sell, who it's for and why it's better than the alternative. A lifestyle image with a vague slogan ('Feel your best') makes them work it out for themselves, and many won't.",
          "The fix: lead with a specific promise, a supporting proof point such as reviews, results or press, and one clear action. On mobile, check what actually appears before the first scroll, because it's often less than you think.",
        ],
      },
      {
        heading: "2. Your product pages don't answer buying questions",
        paragraphs: [
          "The product page is where most purchase decisions are made, and where we usually find the biggest leaks. Shoppers can't touch the product, so the page has to answer every question a good shop assistant would: what it's made of, how it fits, how it works, what's included and who it's for. In Salsify's 2024 research, [42% of shoppers said bad titles and descriptions are enough to make them abandon their cart](https://www.salsify.com/blog/consumer-behavior-why-shoppers-arent-buying).",
          "The fix: put the key facts in scannable text near the top, add sizing or usage guidance, show the product in use, and answer real customer questions in a short FAQ. The same structure also helps AI assistants recommend you, as we explain in [how to write product pages AI assistants cite](/learning/shopify-product-pages-ai-assistants-cite).",
        ],
      },
      {
        heading: "3. There isn't enough trust",
        paragraphs: [
          "New visitors don't know you. Before they hand over their card details they look for evidence that other people bought and were happy, and that they'll be looked after if something goes wrong. Reviews are the strongest of these signals: Northwestern's Spiegel Research Center found a product with five reviews is [270% more likely to be purchased](https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales) than one with none.",
        ],
        bullets: [
          "Reviews, ideally with photos, close to the add-to-cart button rather than buried at the bottom of the page.",
          "Clear shipping, returns and guarantee information on the product page itself.",
          "A real About page, contact details and visible customer support.",
          "Familiar, trusted payment options at checkout.",
        ],
      },
      {
        heading: "4. Shoppers are surprised by costs",
        paragraphs: [
          "[Baymard Institute's long-running research](" + URL.baymard + ") puts the average online cart abandonment rate at around 70%, and extra costs such as shipping, taxes and fees are the most common reason shoppers give for abandoning. Yet many stores still reveal shipping costs only at checkout.",
          "The fix: show shipping costs or your free-shipping threshold on product pages and in the cart, consider building shipping into the price, and test a free-shipping threshold set a little above your average order value.",
        ],
      },
      {
        heading: "5. Your mobile experience is slow or clumsy",
        paragraphs: [
          "Most Shopify traffic is mobile, and mobile is where conversion is lowest. Slow pages, layout that jumps around while loading, tiny tap targets and pop-ups that cover the screen all cost sales. Speed alone matters: in a Deloitte study for Google, a [0.1-second improvement in mobile site speed was associated with 8.4% more retail conversions](https://web.dev/case-studies/milliseconds-make-millions).",
          "The fix: test your top pages on a real phone over a mobile connection, check your Core Web Vitals in Shopify's [Web performance reports](" + URL.webPerf + "), and work through our [Shopify speed optimization checklist](/learning/shopify-speed-optimization-checklist).",
        ],
      },
      {
        heading: "6. Too many apps are fighting for attention",
        paragraphs: [
          "Every app adds code, and many add their own pop-ups, badges and widgets. Stack enough of them and the store gets slower and noisier at the same time.",
          "The fix: audit your apps, remove anything that isn't earning its keep, and consolidate tools that overlap. Here's [which Shopify apps actually improve conversion](/learning/shopify-apps-improve-conversion), and which ones usually don't.",
        ],
      },
      {
        heading: "7. Checkout has unnecessary friction",
        paragraphs: [
          "By the time shoppers reach checkout they've decided to buy, so every obstacle here is expensive. Forced account creation, long forms, missing payment options and unexpected costs are the usual culprits. Baymard Institute estimates the average large ecommerce site could gain [up to a 35% increase in conversion rate](https://baymard.com/research/checkout-usability) through better checkout design alone.",
        ],
        bullets: [
          "Allow guest checkout.",
          "Offer express payment options such as Shop Pay, Apple Pay and Google Pay. Shopify says Shop Pay can lift conversion by [up to 50% versus guest checkout](https://www.shopify.com/enterprise/shopify-checkout), based on a study it commissioned.",
          "Keep the discount code field low-key so shoppers don't leave to hunt for codes.",
          "Repeat returns and delivery information near the payment step.",
        ],
      },
      {
        heading: "How to diagnose your store in an afternoon",
        paragraphs: [
          "You don't need an expensive audit to find your biggest leak. Work through these steps, and AI tools can speed up the research considerably, as we describe in [our AI-assisted CRO process](/learning/ai-conversion-rate-optimization-shopify).",
        ],
        steps: [
          "Open Shopify Analytics and look at your conversion funnel: sessions, added to cart, reached checkout and completed checkout.",
          "Split the funnel by device and find the step with the biggest drop on your highest-traffic segment.",
          "Watch 10 to 20 session recordings of visitors who dropped at that step. [Microsoft Clarity](" + URL.clarity + ") is free and works on Shopify.",
          "Read your last 100 reviews and support tickets, and note recurring questions and complaints.",
          "List the likely causes, estimate the revenue at stake for each, and fix or test the biggest one first.",
        ],
      },
      {
        heading: "What to fix first",
        callout: {
          title: "What a small conversion lift is worth",
          paragraphs: [
            "Before you spend more on ads, put a number on the leak. With example numbers:",
          ],
          rows: [
            { label: "Monthly sessions", value: "40,000" },
            { label: "Conversion rate today", value: "1.5%" },
            { label: "Average order value", value: "$65" },
            { label: "Monthly revenue today", value: "$39,000" },
            { label: "At 1.8% conversion", value: "$46,800" },
            { label: "Difference", value: "+ $7,800 a month (+ $93,600 a year)" },
          ],
          note: "Illustrative. Every extra conversion comes from traffic you've already paid for, so fixing leaks usually pays back faster than buying more traffic.",
        },
        paragraphs: [
          "Prioritize by impact, confidence and effort. Fixes to high-traffic pages such as product pages, the cart and mobile checkout almost always beat fixes to low-traffic pages, and clear bugs should be fixed straight away rather than tested.",
          "Bigger or riskier changes, like a new product page layout or a different offer structure, are worth A/B testing first. Here are [CRO experiments that consistently increase revenue](/learning/cro-experiments-increase-revenue) to get you started.",
        ],
      },
    ],
    checklist: [
      "Conversion rate split by device, channel, and new vs returning visitors",
      "Tracking verified, with no duplicate or missing purchase events",
      "Above-the-fold message says what you sell, who it's for, and why it's better",
      "Product pages answer sizing, materials, usage and shipping questions",
      "Reviews visible near the add-to-cart button",
      "Shipping costs shown before checkout",
      "Top pages tested on a real phone",
      "App stack audited and trimmed",
      "Guest checkout and express payments enabled",
    ],
    faqs: [
      {
        question: "What is a good conversion rate for a Shopify store?",
        answer:
          "It depends on your product, price point and traffic mix. As a rough guide, many Shopify stores convert between about 1.4% and 3%, and above 3% is generally strong. Your own trend, split by device and channel, matters more than any industry average.",
      },
      {
        question: "Why do I get add-to-carts but no sales?",
        answer:
          "Usually because something at the cart or checkout stage changes the shopper's mind: unexpected shipping costs or taxes, a required account, limited payment options or slow delivery estimates. Check your funnel and watch session recordings of shoppers who drop at checkout.",
      },
      {
        question: "Does traffic source affect conversion rate?",
        answer:
          "A lot. Returning visitors, email subscribers and branded search usually convert far better than cold paid social traffic, so a falling blended rate after scaling ads isn't necessarily a website problem.",
      },
      {
        question: "How long does it take to improve conversion rate?",
        answer:
          "Fixing clear problems such as hidden shipping costs, missing product information or broken mobile layouts can show results within weeks. Testing bigger changes properly takes longer, typically a few weeks per test depending on your traffic.",
      },
    ],
    relatedSlugs: [
      "shopify-conversion-rate-benchmarks-2026",
      "cro-experiments-increase-revenue",
      "ai-conversion-rate-optimization-shopify",
    ],
  },

  // ─────────────────────────────────────────────── APPS THAT IMPROVE CONVERSION
  {
    id: "2",
    slug: "shopify-apps-improve-conversion",
    title: "Which Shopify apps actually improve conversion (and which slow you down)",
    metaTitle: "Shopify Apps That Actually Improve Conversion (2026)",
    metaDescription:
      "Which types of Shopify apps reliably lift conversion, which quietly slow your store down, and how to audit and test your app stack. From a Shopify CRO agency.",
    summary:
      "Not all apps are created equal. Here's what actually moves the needle, what quietly slows your store down, and how to audit your app stack.",
    category: "apps",
    readTime: "10 min read",
    primaryKeyword: "Shopify apps to increase conversion",
    keywords: [
      "best Shopify apps for conversion",
      "Shopify conversion apps",
      "Shopify app audit",
      "do Shopify apps slow down my store",
      "Shopify upsell apps",
    ],
    datePublished: PUBLISHED,
    dateModified: UPDATED,
    author: AUTHOR,
    stats: [
      { value: "+8.4%", label: "retail conversions associated with a 0.1s faster mobile site", source: "Deloitte for Google", sourceUrl: "https://web.dev/case-studies/milliseconds-make-millions" },
      { value: "270%", label: "higher purchase likelihood for a product with five reviews vs none", source: "Spiegel Research Center", sourceUrl: "https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales" },
      { value: "$6.77", label: "average revenue per recipient from abandoned cart emails", source: "Klaviyo 2026 benchmarks", sourceUrl: "https://www.klaviyo.com/blog/abandoned-cart-benchmarks" },
    ],
    keyTakeaways: [
      "Apps only improve conversion when they solve a real problem shoppers have. Most stores need fewer apps, not more.",
      "The categories that usually earn their place: reviews, on-site search and filtering, relevant upsells, email and SMS capture, and analytics and testing tools.",
      "The categories that often hurt: stacked pop-ups, fake urgency, and widgets that load on every page.",
      "Audit your apps every quarter: measure speed, check what each app loads on the storefront, and remove what isn't earning its keep.",
    ],
    content: [
      "The Shopify App Store has thousands of apps, and plenty of them promise to increase conversion. Some genuinely do. Many add weight to your store, conflict with each other and clutter the page, and the net effect is fewer sales, not more.",
      "Speed is where the hidden cost shows up. In a Deloitte study for Google, a [0.1-second improvement in mobile site speed was associated with 8.4% more retail conversions and 9.2% higher order values](https://web.dev/case-studies/milliseconds-make-millions), and the 2025 Web Almanac found that [only 48% of mobile sites pass Google's Core Web Vitals](https://almanac.httparchive.org/en/2025/performance). Every app you add pushes in the wrong direction unless it earns its place.",
      "We audit the app stack on almost every store we work with. Here's what we've learned about which categories reliably earn their place, which usually don't, and how to tell the difference on your own store.",
    ],
    sections: [
      {
        heading: "Why more apps often means lower conversion",
        paragraphs: [
          "Most storefront apps work by adding JavaScript, styles and extra network requests to your pages. Each one is small, but they add up: it's common to find stores loading more code from apps than from the theme itself.",
          "That cost shows up in three ways. Pages get slower, especially on mobile ([here's how to fix that](/learning/shopify-speed-optimization-checklist)). The page gets noisier as badges, pop-ups and widgets compete for attention. And apps can conflict with each other, breaking features in ways that are hard to spot.",
        ],
      },
      {
        heading: "Apps that usually improve conversion",
        subsections: [
          {
            heading: "Reviews and user-generated content",
            paragraphs: [
              "Reviews are one of the most reliable conversion drivers because they answer the question every new visitor has: did people like this? Use one well-configured reviews app, show ratings on collection pages, place reviews near the add-to-cart button, and encourage photo reviews. Make sure review text renders in the page HTML, which also helps search engines and [AI assistants recommend your products](/learning/get-shopify-products-recommended-by-chatgpt). Spiegel Research Center found that [most of the lift comes from a product's first five reviews](https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales), so getting every product to five reviews is often worth more than piling more onto your best seller.",
            ],
          },
          {
            heading: "On-site search and filtering",
            paragraphs: [
              "Shoppers who search usually know what they want. Good search handles typos and synonyms, and good filters help people narrow down large collections. Shopify's free [Search & Discovery app](" + URL.searchDiscovery + ") covers filters, synonyms, search boosts and product recommendations, so start there before paying for more.",
            ],
          },
          {
            heading: "Upsells and cross-sells, done thoughtfully",
            paragraphs: [
              "Cart and post-purchase recommendations can lift average order value when they're relevant: complementary products, bundles, or a nudge towards a free-shipping threshold. They hurt when they interrupt the path to checkout with irrelevant pop-ups. Keep them inline, relevant and easy to skip.",
            ],
          },
          {
            heading: "Email and SMS capture",
            paragraphs: [
              "A well-timed sign-up offer turns visitors who aren't ready to buy into subscribers you can win later. One tasteful pop-up with a clear value exchange works far better than several competing ones. The flows behind it pay: Klaviyo's 2026 benchmarks put abandoned cart emails at [$6.77 in revenue per recipient on average](https://www.klaviyo.com/blog/abandoned-cart-benchmarks).",
            ],
          },
          {
            heading: "Analytics, heatmaps and testing",
            paragraphs: [
              "These don't change the shopper's experience directly, but they show you where the problems are and prove whether your fixes work. Heatmaps and session recordings (for example [Microsoft Clarity](" + URL.clarity + "), which is free) and a proper A/B testing tool are worth having on any store with meaningful traffic.",
            ],
          },
        ],
      },
      {
        heading: "Apps that often hurt conversion",
        bullets: [
          "Multiple pop-ups: newsletter, spin-to-win and exit-intent pop-ups stacked on top of a cookie banner, especially on mobile.",
          "Fake urgency and fake social proof: countdown timers that reset, or 'someone just bought this' notifications that aren't real. Shoppers increasingly recognize them, and they damage trust.",
          "Heavy page builders and sliders, which often add a lot of code for effects shoppers don't need.",
          "Widgets that load on every page, such as chat, review carousels or upsell scripts loading sitewide when they're only needed in one place.",
          "Duplicate functionality: two apps doing reviews, or three doing upsells, each adding its own code.",
        ],
      },
      {
        heading: "How to audit your app stack",
        steps: [
          "List every installed app, what it does, what it costs and who on your team owns it.",
          "For each app, write down the problem it solves for shoppers and how you'd know if it's working.",
          "Run [PageSpeed Insights](" + URL.psi + ") on your homepage, a collection page and a product page, and note the results.",
          "Check which apps load on the storefront through app embeds and app blocks in the theme editor, and on which pages.",
          "Remove or disable apps without a clear job, then re-test your speed.",
          "After uninstalling, check your theme for leftover code, which older apps sometimes leave behind.",
        ],
      },
      {
        heading: "How to test whether an app is worth it",
        callout: {
          title: "The break-even test",
          paragraphs: [
            "Judge every paid app on margin, not revenue. With example numbers:",
          ],
          rows: [
            { label: "App cost per month", value: "$150" },
            { label: "Average order value", value: "$50" },
            { label: "Contribution margin", value: "50% (≈ $25 per order)" },
            { label: "Extra orders needed to break even", value: "6 a month" },
          ],
          note: "Illustrative. Add the cost of any speed it takes away, and measure the extra orders with a test, not the app's own dashboard.",
        },
        paragraphs: [
          "For apps that change what shoppers see, such as upsells, badges or pop-ups, the best evidence is a test: show the app to half your traffic and compare conversion rate and revenue per visitor with the other half. Many app dashboards report impressive 'attributed revenue', but attributed revenue isn't the same as extra revenue, because some of those shoppers would have bought anyway.",
          "If you can't run an A/B test, compare a few weeks with and without the app, adjusting for seasonality and promotions. It's less reliable, but still better than trusting the vendor's dashboard. Our guide to [CRO experiments](/learning/cro-experiments-increase-revenue) covers how to set tests up properly.",
        ],
      },
      {
        heading: "Shopify features that can replace apps",
        paragraphs: [
          "Shopify has absorbed a lot of functionality that used to need third-party apps. Before installing something new, check whether Shopify already covers it:",
        ],
        bullets: [
          "Search, filters and product recommendations through Shopify's [Search & Discovery app](" + URL.searchDiscovery + ").",
          "Bundles and subscriptions through Shopify's own free apps.",
          "Reporting help and content drafting through [Sidekick](" + URL.sidekick + "), Shopify's built-in AI assistant.",
          "Size guides, product tabs and announcement bars, which most modern themes include as sections.",
        ],
      },
      {
        heading: "What about AI apps?",
        paragraphs: [
          "AI-powered apps follow the same rule: install them for a specific job, measure the result, and remove them if they don't earn their place. We've mapped out the [AI tools worth using on Shopify](/learning/best-ai-tools-for-shopify), organized by the problem each one solves.",
        ],
      },
    ],
    checklist: [
      "List every app with its job, cost and owner",
      "Run PageSpeed Insights on key pages before and after changes",
      "Remove apps without a clear job",
      "Consolidate overlapping apps",
      "Check for leftover code after uninstalling",
      "Test apps that change what shoppers see",
      "Review the app stack every quarter",
    ],
    faqs: [
      {
        question: "How many apps is too many on Shopify?",
        answer:
          "There's no magic number. What matters is how much code your apps add to the storefront and whether each one earns its place. Some stores run well with 20 apps that mostly work in the admin, while others are slowed down by five heavy storefront apps.",
      },
      {
        question: "Do Shopify apps slow down my store?",
        answer:
          "Many do. Apps that add features to your storefront usually load extra JavaScript and styles. Check your speed with [PageSpeed Insights](" + URL.psi + ") before and after installing an app, and remove apps you're not using.",
      },
      {
        question: "Which type of app increases conversion the most?",
        answer:
          "In our experience, reviews and on-site search are the most reliable, because they answer questions shoppers already have. Upsell apps can raise average order value when the recommendations are genuinely relevant.",
      },
      {
        question: "Should I delete apps I'm not using?",
        answer:
          "Yes. Uninstall them, then check your theme for leftover code, because some older apps leave snippets behind that keep loading on every page.",
      },
    ],
    relatedSlugs: [
      "best-ai-tools-for-shopify",
      "shopify-speed-optimization-checklist",
      "why-shopify-conversion-rate-low",
    ],
  },

  // ─────────────────────────────────────────────────── SPEED CHECKLIST
  {
    id: "3",
    slug: "shopify-speed-optimization-checklist",
    title: "Shopify Speed Optimization Checklist: 21 Fixes for DTC Stores (2026)",
    metaTitle: "Shopify Speed Optimization Checklist: 21 Fixes (2026)",
    metaDescription: "A step-by-step Shopify speed checklist for founders. Hit Google's Core Web Vitals, fix images, apps and theme code, with no developer needed for most steps.",
    socialDescription: "Most slow Shopify stores have the same 5 problems. Here is how to find and fix them in an afternoon.",
    summary: "The exact order we work through when a DTC brand hires us for a speed audit: what to check, how to fix it, and when it's time to call a developer.",
    category: "speed",
    readTime: "10 min read",
    primaryKeyword: "Shopify speed optimization",
    keywords: [
      "Shopify speed optimization checklist",
      "speed up Shopify store",
      "Shopify Core Web Vitals",
      "Shopify page speed",
      "improve Shopify LCP",
    ],
    datePublished: PUBLISHED,
    dateModified: UPDATED,
    author: "Vraj Talati",
    authorRole: "Founder, TwoClicks Media",
    authorBio: "Vraj Talati founded TwoClicks Media, a Shopify CRO agency for DTC founders. This checklist is the order the team works through on every speed audit.",
    howTo: true,
    stats: [
      {
        value: "+8.4%",
        label: "retail conversions associated with a 0.1s faster mobile site",
        source: "Deloitte for Google",
        sourceUrl: "https://web.dev/case-studies/milliseconds-make-millions",
      },
      {
        value: "48%",
        label: "of mobile sites pass all three Core Web Vitals",
        source: "Web Almanac 2025",
        sourceUrl: "https://almanac.httparchive.org/en/2025/performance",
      },
      {
        value: "62%",
        label: "of mobile pages have a good LCP, the weakest Core Web Vital",
        source: "Web Almanac 2025",
        sourceUrl: "https://almanac.httparchive.org/en/2025/performance",
      },
    ],
    keyTakeaways: [
      "Judge speed on Core Web Vitals from real shoppers (LCP, INP and CLS), not the 0 to 100 PageSpeed score.",
      "Images are usually the biggest win: right-size uploads, never lazy-load the hero, and let Shopify's CDN handle image formats.",
      "Apps and tracking scripts come next: remove what doesn't earn its keep, and clean up code that old apps left behind.",
      "Most of this needs no developer. Call one if mobile LCP stays above 4 s, or INP above 500 ms, after Steps 2 to 4.",
    ],
    content: [
      "A slow store doesn't just annoy shoppers. It quietly taxes every rupee or dollar you spend on ads. Deloitte and Google studied mobile sites across retail, travel and luxury brands, and found that a [0.1-second improvement in mobile site speed was associated with 8.4% more retail conversions and 9.2% higher average order value](https://www.deloitte.com/ie/en/services/consulting/research/milliseconds-make-millions.html). That's a tenth of a second.",
      "The good news: on Shopify, most speed problems come from the same five places: images, apps, theme code, fonts and third-party scripts. You can fix most of them yourself in an afternoon.",
      "This checklist is the exact order we work through when a DTC brand hires TwoClicks for a speed audit. Each step tells you what to check, how to fix it, and when it's time to call a developer.",
      "**What you need:** Shopify admin access, the free [PageSpeed Insights](https://pagespeed.web.dev/) tool (no login needed), and 2 to 3 hours.",
    ],
    sections: [
      {
        heading: "Step 1: Measure the right thing first",
        paragraphs: [
          "Don't chase a 100/100 score. Google judges your store on three Core Web Vitals, measured on real shoppers' phones. Here are the targets:",
        ],
        table: {
          caption: "Thresholds from Google's [Core Web Vitals guide](https://web.dev/articles/vitals), measured at the 75th percentile of page visits.",
          headers: ["Metric", "What it means for a shopper", "Good", "Poor"],
          rows: [
            [
              "LCP (Largest Contentful Paint)",
              "How fast the main image or headline shows up",
              "2.5 s or less",
              "Over 4 s",
            ],
            [
              "INP (Interaction to Next Paint)",
              "How fast the page reacts when they tap 'Add to cart'",
              "200 ms or less",
              "Over 500 ms",
            ],
            ["CLS (Cumulative Layout Shift)", "Whether things jump around while loading", "0.1 or less", "Over 0.25"],
          ],
        },
        steps: [
          "Open [PageSpeed Insights](https://pagespeed.web.dev/) and test three URLs: your homepage, your best-selling product page and your top collection page.",
          "Look at the **Discover what your real users are experiencing** box at the top. That's field data from Chrome users, and it's what Google uses. The score below it is a lab simulation.",
          "Always read the **Mobile** tab. Most DTC traffic is mobile.",
          "Record LCP, INP and CLS for each URL in a sheet, with today's date. This is your baseline.",
          "In your Shopify admin, open **Analytics > Reports** and find Shopify's [Web performance reports](https://help.shopify.com/en/manual/online-store/web-performance/web-performance-reports). They track the same Core Web Vitals over time, so you can spot which change made things worse.",
          "**No data in the real-user box?** New or low-traffic stores often see this. Use the lab numbers until you have enough visits, and retest after every change.",
        ],
        callout: {
          title: "What faster pages could be worth",
          paragraphs: ["Using the Deloitte figure as a rough guide, with example numbers:"],
          rows: [
            {
              label: "Monthly online revenue",
              value: "$80,000",
            },
            {
              label: "Conversion lift associated with 0.1s faster mobile pages",
              value: "8.4%",
            },
            {
              label: "Potential extra revenue",
              value: "≈ $6,700 a month",
            },
          ],
          note: "Illustrative. The Deloitte figure is a correlation across 37 brands, not a guarantee, and it required faster pages across the whole journey. Measure your own before-and-after results.",
        },
      },
      {
        heading: "Step 2: Fix your images (the biggest win)",
        paragraphs: [
          "On most stores we audit, images are the main reason LCP is slow. The hero banner and the first product image are usually the culprits.",
        ],
        steps: [
          "**Resize before you upload.** Product images rarely need to be wider than 2048 px, and hero banners rarely need more than 2400 px. Anything bigger is wasted bytes.",
          "**Compress them.** Run files through a free tool like [Squoosh](https://squoosh.app/) or [TinyPNG](https://tinypng.com/) before upload. Aim for under 200 KB per product image and under 400 KB for a hero.",
          "**Don't convert to WebP by hand.** Shopify's CDN [automatically serves AVIF or WebP](https://shopify.dev/changelog/automatic-image-delivery-in-avif) to browsers that support them. Huge uploads only hurt when your theme serves the original file, which older themes and custom sections sometimes do.",
          "**Lazy-load everything below the fold, never the hero.** Images further down the page should have `loading=\"lazy\"`. The first big image should load eagerly, with high priority, or LCP gets worse. Most Online Store 2.0 themes handle this, but check custom sections.",
          "**Serve the right size per device.** Shopify's `image_url` and `image_tag` filters can output a list of widths, so phones download a small file ([Shopify's guide to responsive images](https://performance.shopify.com/blogs/blog/responsive-images-on-shopify-with-liquid)). If your developer hard-coded one big image size, ask them to fix it.",
          "**Kill autoplay video and image sliders above the fold.** A single strong static image loads far faster, and gives shoppers one clear message.",
        ],
        code: {
          language: "liquid",
          caption: "For your developer: a hero image that loads first, and a product image that lazy-loads, following [Shopify's image performance guidance](https://shopify.dev/docs/storefronts/themes/best-practices/performance/use-shopify-image-filters-efficiently).",
          content: "{%- comment -%} Hero: load first, high priority {%- endcomment -%}\n{{ section.settings.image\n  | image_url: width: 2400\n  | image_tag:\n    widths: '600, 900, 1200, 1800, 2400',\n    sizes: '100vw',\n    loading: 'eager',\n    fetchpriority: 'high',\n    preload: true }}\n\n{%- comment -%} Further down the page: lazy-load {%- endcomment -%}\n{{ product.featured_image\n  | image_url: width: 1200\n  | image_tag:\n    widths: '300, 600, 900, 1200',\n    sizes: '(min-width: 990px) 50vw, 100vw',\n    loading: 'lazy' }}",
        },
        callout: {
          label: "Quick test",
          title: "Open your best-selling product page on your phone, over mobile data.",
          paragraphs: ["If the main image takes more than 2 seconds to appear, start here."],
        },
      },
      {
        heading: "Step 3: Audit your apps (and what they left behind)",
        paragraphs: [
          "Every app that adds features to your storefront can add JavaScript that every shopper has to download. Shopify's own help center is blunt about tracking scripts: [the more scripts you have, the slower your store will run](https://help.shopify.com/en/manual/promoting-marketing/pixels/overview). Our guide to [which Shopify apps actually improve conversion](/learning/shopify-apps-improve-conversion) covers which ones are worth keeping.",
        ],
        steps: [
          "**List every installed app** in Settings > Apps and sales channels. Next to each, write what it does, what it earns you, and whether it runs on the storefront.",
          "**Remove anything you haven't used in 30 days**, or anything that duplicates another app (two review apps, two pop-ups, two upsell tools).",
          "**Hunt for leftover code.** Shopify warns that [some apps add code to your theme that isn't removed when you uninstall them](https://help.shopify.com/en/manual/apps/uninstalling-apps). Search your theme files for the app's name, and for stray `<script>` tags or snippets in `theme.liquid`.",
          "**Prefer apps built on theme app extensions.** Their blocks load only where you place them, and Shopify [removes them automatically when the app is uninstalled](https://shopify.dev/docs/apps/build/online-store/theme-app-extensions/ux). Ask the developer before you install.",
          "**Test before and after.** Duplicate your theme, remove an app's embed in the copy, and run PageSpeed Insights on the preview. If LCP or INP improves noticeably, that app is expensive.",
        ],
        callout: {
          label: "Rule of thumb",
          title: "If an app can't show you the revenue it brings, it shouldn't get to slow down every page view.",
        },
      },
      {
        heading: "Step 4: Theme, fonts and tracking scripts",
        paragraphs: [
          "Once images and apps are clean, what's left is usually the theme itself, and the marketing tags stacked on top of it.",
        ],
        subsections: [
          {
            heading: "Theme",
            bullets: [
              "**Know your starting point.** Shopify's free [Dawn](https://themes.shopify.com/themes/dawn/styles/default) theme is a fast baseline. Heavy premium themes with mega menus, animations and many sections are often slower out of the box.",
              "**Remove sections you don't use** on the homepage. Each one adds HTML, CSS and sometimes scripts.",
              "**Check for render-blocking scripts.** PageSpeed Insights flags them. Scripts in `theme.liquid` without `defer` or `async` are a common cause.",
              "**Watch for heavy Liquid loops**, like a collection page looping over every variant of every product. They slow down server response time (TTFB), and Shopify's Theme Inspector for Chrome shows which Liquid code is slowest. This one usually needs a developer.",
            ],
          },
          {
            heading: "Fonts",
            bullets: [
              "**Use one or two font families, max.** Every extra weight is another file.",
              "**Prefer Shopify's font library or system fonts** over custom fonts loaded from Google Fonts or Adobe. If you use custom fonts, preload the main one and use `font-display: swap`.",
            ],
          },
          {
            heading: "Tracking and third-party scripts",
            bullets: [
              "**Count your pixels.** Meta, Google Ads, GA4, TikTok, Pinterest, Klaviyo, Hotjar, chat widgets: each one costs time.",
              "**Move pixels to Shopify's Customer events** (Settings > Customer events) where possible. [Pixels added there run in a sandbox](https://shopify.dev/docs/apps/build/marketing-analytics/pixels), isolated from your theme, instead of being pasted into `theme.liquid`.",
              "**Delay chat widgets and heatmaps** until the shopper scrolls or interacts. Nobody needs a chat bubble in the first second.",
            ],
          },
        ],
        callout: {
          label: "When to call a developer",
          title: "If your mobile LCP is still above 4 s, or INP above 500 ms, after Steps 2 to 4, the problem is likely in the theme code itself.",
        },
      },
    ],
    checklistTitle: "The 21-point checklist",
    checklistIntro: "Print it or save it as a PDF. Work top to bottom: the early items give the biggest gains for the least effort.",
    checklistGroups: [
      {
        title: "Measure",
        items: [
          "Test your homepage, top product and top collection page on PageSpeed Insights (Mobile)",
          "Record LCP, INP and CLS from the real-user data as your baseline",
          "Bookmark Shopify's Web performance reports",
        ],
      },
      {
        title: "Images",
        items: [
          "Resize product images to 2048 px wide max, and heroes to 2400 px",
          "Compress to under 200 KB (product) and 400 KB (hero)",
          "Lazy-load images below the fold, and keep the hero eager",
          "Use `image_url` and `image_tag` with responsive widths, not one giant size",
          "Remove autoplay video and sliders above the fold",
        ],
      },
      {
        title: "Apps",
        items: [
          "List every app, what it earns, and whether it loads on the storefront",
          "Uninstall unused or duplicate apps",
          "Clean leftover app code from `theme.liquid` and snippets",
          "Choose apps that use theme app extensions",
          "Test each heavy app's impact on a duplicate theme",
        ],
      },
      {
        title: "Theme",
        items: [
          "Remove unused homepage sections",
          "Add `defer` to render-blocking scripts",
          "Flag heavy Liquid loops for your developer",
        ],
      },
      {
        title: "Fonts",
        items: [
          "Limit fonts to one or two families",
          "Use Shopify or system fonts, or preload custom ones with `font-display: swap`",
        ],
      },
      {
        title: "Scripts",
        items: [
          "Move tracking pixels to Shopify's Customer events",
          "Delay chat widgets and heatmaps until interaction",
        ],
      },
      {
        title: "Verify",
        items: ["Retest the same three URLs and compare against your baseline"],
      },
    ],
    cta: {
      heading: "Get a free speed audit",
      text: "Don't want to do this yourself? Send us your store URL. We'll run this checklist on your three key pages and send you a prioritized fix list within 48 hours. No sales call required.",
      button: "Book your free speed audit",
      href: "/audit",
    },
    faqs: [
      {
        question: "What is a good PageSpeed score for a Shopify store?",
        answer: "The score matters less than Core Web Vitals. Aim for LCP under 2.5 s, INP under 200 ms and CLS under 0.1 on mobile, measured on real visits. Plenty of stores pass Core Web Vitals with a modest mobile lab score, so judge yourself on the real-user data.",
      },
      {
        question: "Do Shopify apps slow down my store?",
        answer: "Apps that add scripts to your storefront do. Apps that only work in your admin, like inventory or accounting tools, don't affect what shoppers see.",
      },
      {
        question: "Does uninstalling an app remove its code?",
        answer: "Not always. Apps built on theme app extensions are removed cleanly, but older apps that edit your theme files can leave snippets behind. Check `theme.liquid` and the snippets folder after uninstalling.",
      },
      {
        question: "Should I switch themes to get faster?",
        answer: "Only after fixing images, apps and scripts. Those cause most slowdowns, and a new theme won't fix them if you reinstall the same apps.",
      },
      {
        question: "Does page speed affect SEO?",
        answer: "Yes, as one factor among many. Core Web Vitals are part of [Google's page experience signals](https://developers.google.com/search/docs/appearance/page-experience), although relevance and content quality matter more. Speed has a more direct effect on conversion.",
      },
      {
        question: "How often should I check speed?",
        answer: "Monthly, and every time you add an app, a new section or a tracking pixel.",
      },
    ],
    relatedSlugs: [
      "shopify-apps-improve-conversion",
      "why-shopify-conversion-rate-low",
      "is-your-shopify-store-invisible-to-ai-checklist",
    ],
  },

  // ──────────────────────────────────────────────────── CRO EXPERIMENTS
  {
    id: "4",
    slug: "cro-experiments-increase-revenue",
    title: "12 CRO experiments that consistently increase revenue",
    metaTitle: "12 CRO Experiments That Increase Shopify Revenue",
    metaDescription:
      "Twelve A/B test ideas for Shopify stores across product pages, collections, cart and offers, plus how to run tests you can trust, even with modest traffic.",
    summary:
      "Twelve A/B test ideas for Shopify stores, grounded in what shoppers actually struggle with, plus how to run tests that give you answers you can trust.",
    category: "ux",
    readTime: "12 min read",
    primaryKeyword: "CRO experiments",
    keywords: [
      "A/B test ideas ecommerce",
      "Shopify A/B testing",
      "conversion rate optimization tests",
      "ecommerce experiments",
      "CRO test ideas",
    ],
    datePublished: PUBLISHED,
    dateModified: UPDATED,
    author: AUTHOR,
    stats: [
      { value: "~10%", label: "of experiments produce results that improve the bottom line", source: "Stefan Thomke, Harvard Business School", sourceUrl: "https://www.library.hbs.edu/working-knowledge/creating-the-experimentation-organization" },
      { value: "35%", label: "potential conversion lift for large ecommerce sites from better checkout design", source: "Baymard Institute", sourceUrl: "https://baymard.com/research/checkout-usability" },
      { value: "270%", label: "higher purchase likelihood for a product with five reviews vs none", source: "Spiegel Research Center", sourceUrl: "https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales" },
    ],
    keyTakeaways: [
      "The most reliable experiments fix a real problem you've seen in your own research, not ideas copied from a list.",
      "Product pages, the cart and mobile checkout are usually where tests pay off most, because that's where buying decisions happen.",
      "Measure revenue per visitor, not just conversion rate, so discounts and upsells are judged fairly.",
      "Set the sample size and duration before you start, run full weeks, and never stop a test early because it looks like a winner.",
    ],
    content: [
      "No experiment works on every store. But some changes win far more often than others, because they fix problems shoppers run into almost everywhere: unanswered questions, hidden costs, weak proof and friction on mobile.",
      "That matters because most tests lose. Harvard Business School's Stefan Thomke has found that [only about 10% of experiments produce results that improve the bottom line](https://www.library.hbs.edu/working-knowledge/creating-the-experimentation-organization). Starting from proven problem areas raises your hit rate: in checkout alone, Baymard estimates large sites could gain [up to 35% in conversion rate](https://baymard.com/research/checkout-usability) from better design.",
      "Below are twelve experiments we come back to again and again, grouped by where they happen in the funnel. Treat them as starting points and validate each one against your own data, because the best test ideas always come from [research on your own store](/learning/ai-conversion-rate-optimization-shopify).",
    ],
    sections: [
      {
        heading: "Product page experiments",
        subsections: [
          {
            heading: "1. Lead with the benefit, not the brand story",
            paragraphs: [
              "Test a short, specific benefit statement and three scannable bullet points above the fold against your current description. Shoppers decide quickly, so make the key reasons to buy impossible to miss.",
            ],
          },
          {
            heading: "2. Move reviews closer to the buy button",
            paragraphs: [
              "Show the star rating and review count next to the product title, and a few highlighted reviews near the add-to-cart button, instead of only at the bottom of the page. Reviews are one of the strongest proof points you have: Spiegel Research Center found a product with five reviews is [270% more likely to be purchased](https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales) than one with none.",
            ],
          },
          {
            heading: "3. Add sizing or 'which one is right for me' guidance",
            paragraphs: [
              "For apparel and anything with variants, test a size guide or fit note ('runs small, so size up') right in the variant selector. It answers the biggest pre-purchase question and tends to reduce returns too.",
            ],
          },
          {
            heading: "4. Show shipping and returns next to the add-to-cart button",
            paragraphs: [
              "A short line such as 'Free shipping over $50 · 30-day returns' right by the button removes a worry at the moment of decision. Hidden costs are a leading cause of [low Shopify conversion rates](/learning/why-shopify-conversion-rate-low).",
            ],
          },
          {
            heading: "5. A sticky add-to-cart bar on mobile",
            paragraphs: [
              "On long mobile product pages, test a sticky add-to-cart bar so the buy button is always one tap away.",
            ],
          },
          {
            heading: "6. Change the image order",
            paragraphs: [
              "Test leading with a lifestyle image of the product in use against a plain product shot, and try adding a short video that demonstrates the product.",
            ],
          },
        ],
      },
      {
        heading: "Collection page experiments",
        subsections: [
          {
            heading: "7. Richer product cards",
            paragraphs: [
              "Test adding star ratings, a one-line key benefit or color swatches to product cards, so shoppers can compare products without opening every one.",
            ],
          },
          {
            heading: "8. Smarter default sorting and filters",
            paragraphs: [
              "Test sorting collections by best sellers rather than newest, and make the filters shoppers actually use, such as size, price and type, easy to reach on mobile. Shopify's free [Search & Discovery app](" + URL.searchDiscovery + ") handles filters and search synonyms.",
            ],
          },
        ],
      },
      {
        heading: "Cart and checkout experiments",
        subsections: [
          {
            heading: "9. A free-shipping progress bar",
            paragraphs: [
              "Test a free-shipping threshold set a little above your average order value, with a progress bar in the cart ('You're $12 away from free shipping'). Judge it on revenue per visitor and average order value, not just conversion rate.",
            ],
          },
          {
            heading: "10. Relevant cart add-ons",
            paragraphs: [
              "Test one or two complementary products in the cart, such as refills, accessories or a matching item, against no recommendations at all. Relevance matters far more than volume.",
            ],
          },
          {
            heading: "11. Express checkout buttons earlier",
            paragraphs: [
              "Test showing express payment buttons such as Shop Pay, Apple Pay and Google Pay on the product page or in the cart, so returning shoppers can skip steps. Shopify says Shop Pay can lift conversion by [up to 50% versus guest checkout](https://www.shopify.com/enterprise/shopify-checkout), based on a study it commissioned, so it's worth testing how early you show it.",
            ],
          },
        ],
      },
      {
        heading: "Offer experiments",
        subsections: [
          {
            heading: "12. Bundles versus discounts",
            paragraphs: [
              "Instead of a sitewide percentage discount, test a bundle ('buy two, save 15%') or a gift with purchase. Bundles can lift order value without training customers to wait for sales. Judge the result on revenue and margin, not just the number of orders.",
            ],
          },
        ],
      },
      {
        heading: "How to run tests you can trust",
        callout: {
          title: "Why revenue per visitor beats conversion rate",
          paragraphs: [
            "A discount test can 'win' on conversion and still lose you money. With example numbers:",
          ],
          rows: [
            { label: "Control: conversion × AOV", value: "2.0% × $80 = $1.60 per visitor" },
            { label: "10% off: conversion × AOV", value: "2.2% × $72 ≈ $1.58 per visitor" },
            { label: "Result", value: "More orders, less revenue, lower margin" },
          ],
          note: "Illustrative. Always judge price and offer tests on revenue per visitor and margin, not conversion rate alone.",
        },
        steps: [
          "Start with a hypothesis based on evidence: 'Because we saw X, we believe changing Y will improve Z.'",
          "Pick one primary metric up front. For most ecommerce tests, revenue per visitor is the best choice.",
          "Estimate the sample size you need before you start, and run the test for at least one to two full weeks so both weekdays and weekends are included.",
          "Don't stop a test early because it looks like a winner. Early results swing a lot.",
          "Watch guardrail metrics such as returns, margin and average order value.",
          "Log every test, including the losers. A losing test still teaches you something about your customers.",
        ],
      },
      {
        heading: "What if you don't have much traffic?",
        paragraphs: [
          "A/B tests need volume. If your store gets a few hundred orders a month, small tweaks like button colors will never reach a reliable result.",
          "Focus instead on bigger, bolder changes that could plausibly move results a lot, fix obvious problems without testing them, and use qualitative research such as session recordings, customer interviews and surveys to guide decisions.",
        ],
      },
      {
        heading: "Can you A/B test on Shopify?",
        paragraphs: [
          "Yes. Several Shopify testing apps can test themes, page templates, content and pricing without Shopify Plus. Checkout customization is more restricted and depends on your plan, so most tests focus on product pages, collections and the cart.",
          "If you're also personalizing the store, keep a control group so you can tell what's actually working. Our [AI personalization playbook](/learning/ai-personalization-shopify-playbook) explains how.",
        ],
      },
    ],
    checklist: [
      "Hypothesis based on research, written down before launch",
      "One primary metric (usually revenue per visitor) chosen in advance",
      "Sample size and duration set before launch",
      "Test runs for full weeks",
      "Guardrail metrics monitored",
      "Results and learnings logged",
    ],
    faqs: [
      {
        question: "How long should an A/B test run?",
        answer:
          "Until it reaches the sample size you planned, and for at least one to two full weeks so you capture both weekday and weekend behavior. Stopping early because the results look good is the most common testing mistake.",
      },
      {
        question: "What should I test first on a Shopify store?",
        answer:
          "Start where the biggest drop-off meets the most traffic, usually mobile product pages or the cart. Base your first test on a problem you've seen in session recordings, reviews or support tickets.",
      },
      {
        question: "Can I run A/B tests without Shopify Plus?",
        answer:
          "Yes. Several Shopify testing apps work without Plus for themes, templates and content. Checkout changes are more restricted on non-Plus plans.",
      },
      {
        question: "What is a good result for a CRO test?",
        answer:
          "Any reliable answer is a good result. Winners add revenue, and clear losers stop you rolling out a change that would have hurt. Be skeptical of very large uplifts on small samples.",
      },
    ],
    relatedSlugs: [
      "ai-conversion-rate-optimization-shopify",
      "ai-personalization-shopify-playbook",
      "why-shopify-conversion-rate-low",
    ],
  },
];
