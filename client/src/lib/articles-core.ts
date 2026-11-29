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
          "The fix: test your top pages on a real phone over a mobile connection, check your Core Web Vitals in Shopify's [Web performance reports](" + URL.webPerf + "), and work through our [Shopify speed optimisation checklist](/learning/speed-optimization-checklist).",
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
          "Prioritise by impact, confidence and effort. Fixes to high-traffic pages such as product pages, the cart and mobile checkout almost always beat fixes to low-traffic pages, and clear bugs should be fixed straight away rather than tested.",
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
          "That cost shows up in three ways. Pages get slower, especially on mobile ([here's how to fix that](/learning/speed-optimization-checklist)). The page gets noisier as badges, pop-ups and widgets compete for attention. And apps can conflict with each other, breaking features in ways that are hard to spot.",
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
          "Fake urgency and fake social proof: countdown timers that reset, or 'someone just bought this' notifications that aren't real. Shoppers increasingly recognise them, and they damage trust.",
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
          "AI-powered apps follow the same rule: install them for a specific job, measure the result, and remove them if they don't earn their place. We've mapped out the [AI tools worth using on Shopify](/learning/best-ai-tools-for-shopify), organised by the problem each one solves.",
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
      "speed-optimization-checklist",
      "why-shopify-conversion-rate-low",
    ],
  },

  // ─────────────────────────────────────────────────── SPEED CHECKLIST
  {
    id: "3",
    slug: "speed-optimization-checklist",
    title: "Shopify speed optimisation checklist for DTC founders",
    metaTitle: "Shopify Speed Optimization Checklist for DTC Founders",
    metaDescription:
      "A step-by-step checklist to make your Shopify store faster and pass Core Web Vitals: measure, audit apps, fix images, trim your theme and keep it fast.",
    summary:
      "A practical, step-by-step checklist to make your Shopify store faster and pass Core Web Vitals, without needing to be technical.",
    category: "speed",
    readTime: "10 min read",
    primaryKeyword: "Shopify speed optimization",
    keywords: [
      "Shopify speed checklist",
      "speed up Shopify store",
      "Shopify Core Web Vitals",
      "Shopify page speed",
      "improve Shopify LCP",
    ],
    datePublished: PUBLISHED,
    dateModified: UPDATED,
    author: AUTHOR,
    stats: [
      { value: "+8.4%", label: "retail conversions associated with a 0.1s faster mobile site", source: "Deloitte for Google", sourceUrl: "https://web.dev/case-studies/milliseconds-make-millions" },
      { value: "48%", label: "of mobile sites pass all three Core Web Vitals", source: "Web Almanac 2025", sourceUrl: "https://almanac.httparchive.org/en/2025/performance" },
      { value: "62%", label: "of mobile pages have a good LCP, the weakest Core Web Vital", source: "Web Almanac 2025", sourceUrl: "https://almanac.httparchive.org/en/2025/performance" },
    ],
    keyTakeaways: [
      "Measure first: Shopify's Web performance reports show real-visitor Core Web Vitals, and PageSpeed Insights pinpoints specific problems.",
      "Aim for Google's 'good' thresholds: LCP of 2.5 seconds or less, INP of 200 milliseconds or less, and CLS of 0.1 or less.",
      "Apps and third-party scripts are usually the biggest cause of slow Shopify stores, followed by oversized images and heavy themes.",
      "Speed work is never one-and-done. Re-check after every new app, theme change or campaign.",
    ],
    content: [
      "Page speed directly affects conversion. Slow pages lose impatient mobile shoppers before they ever see your product, and a page that jumps around while it loads makes people tap the wrong thing. In a Deloitte study for Google covering 37 brands, a [0.1-second improvement in mobile site speed was associated with 8.4% more retail conversions and 9.2% higher average order values](https://web.dev/case-studies/milliseconds-make-millions).",
      "Speed also feeds into search, because Core Web Vitals are part of [Google's page experience signals](https://developers.google.com/search/docs/appearance/page-experience). And most of the web still falls short: the 2025 Web Almanac found that [only 48% of mobile sites pass all three Core Web Vitals](https://almanac.httparchive.org/en/2025/performance).",
      "The good news is that most Shopify speed problems come from a short list of causes, and you can fix many of them without touching code. Work through this checklist in order.",
    ],
    sections: [
      {
        heading: "Step 1: Measure your speed properly",
        paragraphs: [
          "Start with real-visitor data. Shopify's [Web performance reports](" + URL.webPerf + ") show your store's Core Web Vitals based on real visits over the last 30 days, and you can break them down by page type.",
          "Then run [PageSpeed Insights](" + URL.psi + ") on your homepage, a collection page and your best-selling product page. It shows field data from real Chrome users where available, plus a lab test with specific recommendations.",
          "Google defines a 'good' score for each Core Web Vital, measured at the 75th percentile of page visits ([here's how the thresholds were set](" + URL.cwvThresholds + ")):",
        ],
        table: {
          caption: "Thresholds from [web.dev](https://web.dev/articles/defining-core-web-vitals-thresholds), measured at the 75th percentile of page visits.",
          headers: ["Metric", "What it measures", "Good", "Poor"],
          rows: [
            ["Largest Contentful Paint (LCP)", "How quickly the main content, usually the hero or product image, appears", "≤ 2.5 s", "> 4 s"],
            ["Interaction to Next Paint (INP)", "How quickly the page responds to taps and clicks", "≤ 200 ms", "> 500 ms"],
            ["Cumulative Layout Shift (CLS)", "How much the layout jumps around while loading", "≤ 0.1", "> 0.25"],
          ],
        },
      },
      {
        heading: "Step 2: Audit your apps and third-party scripts",
        paragraphs: [
          "On most slow Shopify stores we audit, apps and third-party scripts are the biggest single cause. Reviews widgets, chat, pop-ups, upsell tools, tracking pixels and heatmaps each add code that the browser has to download and run.",
          "Remove apps you don't use, consolidate overlapping ones, and make sure each app only loads where it's needed. Our guide to [which Shopify apps actually improve conversion](/learning/shopify-apps-improve-conversion) walks through a full app audit.",
        ],
        bullets: [
          "Uninstall apps you no longer use, and check your theme for leftover code afterwards.",
          "Turn off app embeds you don't need in the theme editor.",
          "Load chat widgets only on pages where customers need them, or after the page has loaded.",
          "Review tracking pixels and tags, and remove old ones from past campaigns.",
        ],
      },
      {
        heading: "Step 3: Fix your images",
        paragraphs: [
          "Images are usually the largest files on a store. Shopify's CDN can serve resized, modern-format images when your theme uses it properly, but oversized uploads and the wrong loading strategy still slow pages down.",
        ],
        bullets: [
          "Upload images at a sensible size. Around 2,000 to 2,500 pixels on the long edge is plenty for most product photos.",
          "Don't lazy-load your hero or main product image. It's usually your LCP element and should load first.",
          "Do lazy-load images further down the page.",
          "Avoid autoplaying hero videos and large image carousels, especially on mobile.",
          "Set image dimensions so the browser can reserve space and avoid layout shift.",
        ],
      },
      {
        heading: "Step 4: Choose and trim your theme",
        paragraphs: [
          "Themes vary widely in how much code they load. A modern Online Store 2.0 theme built with performance in mind is a good baseline, while heavily customised or older themes often carry a lot of unused code.",
        ],
        bullets: [
          "Remove sections and features you don't use.",
          "Limit custom fonts to one or two families and a few weights.",
          "Keep custom code changes minimal, and document them.",
          "Before switching themes, test the new theme's speed with your own products and apps, not just the demo store.",
        ],
      },
      {
        heading: "Step 5: Reduce layout shift",
        paragraphs: [
          "Layout shift happens when content moves after it first appears: an announcement bar sliding in, a reviews widget pushing the page down, or images loading without dimensions. It's frustrating, and it causes mis-taps.",
        ],
        bullets: [
          "Reserve space for banners, review stars and app widgets.",
          "Set width and height on images and video embeds.",
          "Avoid inserting content above what the shopper is already reading.",
          "Use font loading settings that avoid large text reflows.",
        ],
      },
      {
        heading: "Step 6: Make interactions responsive",
        paragraphs: [
          "INP measures how quickly the page reacts when someone taps a button, opens a menu or picks a variant. Heavy JavaScript, usually from apps and tracking scripts, is the main cause of slow interactions. Removing unnecessary scripts in Step 2 is the biggest win. For custom features, ask your developer to break up long-running scripts.",
        ],
      },
      {
        heading: "Step 7: Keep it fast",
        callout: {
          title: "What faster pages could be worth",
          paragraphs: [
            "Using the Deloitte figure as a rough guide, with example numbers:",
          ],
          rows: [
            { label: "Monthly online revenue", value: "$80,000" },
            { label: "Conversion lift associated with 0.1s faster mobile pages", value: "8.4%" },
            { label: "Potential extra revenue", value: "≈ $6,700 a month" },
          ],
          note: "Illustrative. The Deloitte figure is a correlation across 37 brands, not a guarantee, and it required faster pages across the whole journey. Measure your own before-and-after results.",
        },
        paragraphs: [
          "Speed is one of several things that drag conversion down. For the full picture, see [why your Shopify conversion rate is low](/learning/why-shopify-conversion-rate-low). To keep the gains you've made:",
        ],
        bullets: [
          "Check Shopify's Web performance reports every month.",
          "Run PageSpeed Insights before and after installing any app or changing your theme.",
          "Agree a simple rule with your team: no new app or script without a clear job and a speed check.",
        ],
      },
    ],
    checklist: [
      "Check Core Web Vitals in Shopify's Web performance reports",
      "Run PageSpeed Insights on home, collection and product pages",
      "Remove unused apps and leftover app code",
      "Turn off unnecessary app embeds",
      "Don't lazy-load the hero or main product image",
      "Lazy-load images below the fold",
      "Set dimensions on images and embeds",
      "Limit fonts to one or two families",
      "Remove old tracking pixels",
      "Re-test after every app or theme change",
    ],
    faqs: [
      {
        question: "What is a good speed for a Shopify store?",
        answer:
          "Aim to pass Google's Core Web Vitals on real visits: Largest Contentful Paint of 2.5 seconds or less, Interaction to Next Paint of 200 milliseconds or less, and Cumulative Layout Shift of 0.1 or less.",
      },
      {
        question: "Does page speed affect SEO?",
        answer:
          "Yes, as one factor among many. Core Web Vitals are part of [Google's page experience signals](" + URL.pageExperience + "), although relevance and content quality matter more. Speed has a more direct effect on conversion.",
      },
      {
        question: "Do I need a developer to speed up my Shopify store?",
        answer:
          "Not for the biggest wins. Removing unused apps, fixing images and trimming theme features can all be done in the Shopify admin. A developer helps with custom code, script loading and deeper theme work.",
      },
      {
        question: "Why is my Shopify store slow on mobile but fine on desktop?",
        answer:
          "Phones have less processing power and often slower connections, so heavy JavaScript and large images hurt more. Always measure mobile separately, because that's where most Shopify traffic comes from.",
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
              "Test adding star ratings, a one-line key benefit or colour swatches to product cards, so shoppers can compare products without opening every one.",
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
          "A/B tests need volume. If your store gets a few hundred orders a month, small tweaks like button colours will never reach a reliable result.",
          "Focus instead on bigger, bolder changes that could plausibly move results a lot, fix obvious problems without testing them, and use qualitative research such as session recordings, customer interviews and surveys to guide decisions.",
        ],
      },
      {
        heading: "Can you A/B test on Shopify?",
        paragraphs: [
          "Yes. Several Shopify testing apps can test themes, page templates, content and pricing without Shopify Plus. Checkout customisation is more restricted and depends on your plan, so most tests focus on product pages, collections and the cart.",
          "If you're also personalising the store, keep a control group so you can tell what's actually working. Our [AI personalisation playbook](/learning/ai-personalization-shopify-playbook) explains how.",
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
          "Until it reaches the sample size you planned, and for at least one to two full weeks so you capture both weekday and weekend behaviour. Stopping early because the results look good is the most common testing mistake.",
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
          "Any reliable answer is a good result. Winners add revenue, and clear losers stop you rolling out a change that would have hurt. Be sceptical of very large uplifts on small samples.",
      },
    ],
    relatedSlugs: [
      "ai-conversion-rate-optimization-shopify",
      "ai-personalization-shopify-playbook",
      "why-shopify-conversion-rate-low",
    ],
  },
];
