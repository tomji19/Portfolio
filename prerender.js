// Runs after "vite build": writes every page as complete HTML, so Google and AI
// tools can read the site without running JavaScript.
import { readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import {
  llmsText,
  notFoundPage,
  pages,
  render,
  schemaFor,
  SITE_URL,
} from "./dist-ssr/entry-server.js";

const template = readFileSync("dist/index.html", "utf8");
const fonts = readdirSync("dist/assets")
  .filter((file) => file.endsWith(".woff2"))
  .map(
    (file) =>
      `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin />`,
  )
  .join("\n    ");

const escape = (text) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;");

function head(path, page) {
  const title = escape(page.title);
  const description = escape(page.description);
  const basics = `<title>${title}</title>
    <meta name="description" content="${description}" />
    ${fonts}`;
  if (page === notFoundPage)
    return `${basics}
    <meta name="robots" content="noindex" />`;

  const url = SITE_URL + path;
  const image = `${SITE_URL}/og-image.jpg`;
  const schema = JSON.stringify(schemaFor(path)).replaceAll("<", "\\u003c");
  return `${basics}
    <meta name="author" content="Youssef Ashour" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="${path === "/" ? "profile" : "article"}" />
    <meta property="og:site_name" content="Youssef Ashour" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Youssef Ashour, Frontend Developer and UI/UX Designer" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${schema}</script>`;
}

async function write(path, page, file) {
  const html = await render(path);
  writeFileSync(
    `dist/${file}`,
    template
      .replace(/<title>[\s\S]*?<\/title>/, () => head(path, page))
      .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`),
  );
}

for (const [path, page] of Object.entries(pages))
  await write(
    path,
    page,
    path === "/" ? "index.html" : `${path.slice(1)}.html`,
  );
await write("/404", notFoundPage, "404.html");

const urls = Object.keys(pages).map(
  (path) => `  <url><loc>${SITE_URL}${path}</loc></url>`,
);
writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`,
);
writeFileSync("dist/llms.txt", llmsText);
rmSync("dist-ssr", { recursive: true, force: true });
console.log(`Prerendered ${urls.length} pages, 404, sitemap.xml and llms.txt`);
