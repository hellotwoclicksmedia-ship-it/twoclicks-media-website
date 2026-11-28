// Builds the client, then prerenders every route to static HTML with per-page SEO tags,
// and generates sitemap.xml + robots.txt. Used as the Vercel build command.
//
//   npx tsx script/prerender.ts
import { build as viteBuild } from "vite";
import { mkdir, readFile, rm, writeFile } from "fs/promises";
import path from "path";
import { pathToFileURL } from "url";

const root = path.resolve(import.meta.dirname, "..");
const outDir = path.join(root, "dist/public");
const ssrOutDir = path.join(root, "dist/ssr");
const SEO_BLOCK = /<!--seo:start-->[\s\S]*?<!--seo:end-->/;
const ROOT_DIV = '<div id="root"></div>';

async function main() {
  console.log("building client...");
  await viteBuild({ configFile: path.join(root, "vite.config.ts") });

  console.log("building prerender bundle...");
  await viteBuild({
    configFile: path.join(root, "vite.config.ts"),
    logLevel: "warn",
    build: {
      ssr: path.join(root, "client/src/entry-server.tsx"),
      outDir: ssrOutDir,
      emptyOutDir: true,
      rollupOptions: { output: { format: "esm", entryFileNames: "entry-server.mjs" } },
    },
    ssr: { noExternal: true },
  });

  const mod = await import(pathToFileURL(path.join(ssrOutDir, "entry-server.mjs")).href);
  const { render, routes, renderHeadTags } = mod as typeof import("../client/src/entry-server");

  const template = await readFile(path.join(outDir, "index.html"), "utf-8");
  if (!SEO_BLOCK.test(template) || !template.includes(ROOT_DIV)) {
    throw new Error("index.html is missing the <!--seo:start--> block or the root div");
  }

  const pageFor = (url: string) => {
    const { html, seo } = render(url);
    if (!seo) throw new Error(`No SEO meta collected for ${url}; does the page call useDocumentTitle?`);
    return template
      .replace(SEO_BLOCK, renderHeadTags(seo))
      .replace(ROOT_DIV, `<div id="root">${html}</div>`);
  };

  for (const route of routes) {
    const file =
      route.path === "/" ? path.join(outDir, "index.html") : path.join(outDir, route.path, "index.html");
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, pageFor(route.path));
    console.log(`  prerendered ${route.path}`);
  }

  // Vercel serves 404.html with a real 404 status for unknown URLs.
  await writeFile(path.join(outDir, "404.html"), pageFor("/__not-found__"));
  console.log("  prerendered 404.html");

  const SITE_URL = "https://www.twoclicksmedia.com";
  const urls = [
    ...routes.map((r) => ({
      loc: r.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${r.path}`,
      changefreq: r.changefreq,
      priority: r.priority,
      lastmod: r.lastmod,
    })),
    { loc: `${SITE_URL}/product-portfolio/`, changefreq: "monthly", priority: 0.6, lastmod: undefined },
  ];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
${u.lastmod ? `    <lastmod>${u.lastmod}</lastmod>\n` : ""}    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority.toFixed(1)}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>
`;
  await writeFile(path.join(outDir, "sitemap.xml"), sitemap);
  console.log(`  wrote sitemap.xml (${urls.length} urls)`);

  await rm(ssrOutDir, { recursive: true, force: true });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
