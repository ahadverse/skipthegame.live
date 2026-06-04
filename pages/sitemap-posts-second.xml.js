//pages/sitemap-posts-second.xml.js
const EXTERNAL_DATA_URL =
  "https://skipthegame-live-backend.vercel.app/api/products/sitemap2";

function generateSiteMap(posts, siteUrl) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${posts
    .map((id) => {
      return `
  <url>
    <loc>${siteUrl}/post/details/${id?.category}/${id?._id}</loc>
    <lastmod>${new Date(id?.createdAt || Date.now()).toISOString().split("T")[0]}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>`;
    })
    .join("")}
</urlset>`;
}

function SiteMap() {}

export async function getServerSideProps({ res }) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://skipthegame.live";
  const request = await fetch(EXTERNAL_DATA_URL);
  const posts = await request.json();
  const news = posts.data;

  const sitemap = generateSiteMap(news, siteUrl);

  res.setHeader("Content-Type", "text/xml");
  res.write(sitemap);
  res.end();

  return { props: {} };
}

export default SiteMap;
