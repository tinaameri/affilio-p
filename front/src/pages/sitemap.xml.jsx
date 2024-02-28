const EXTERNAL_DATA_URL = 'https://affilio.ir';
import { requestPosts } from '@/api/query/blogPosts';
import { getSlug, getConfig } from '@/api/query/shared';

function generateSiteMap(posts, pages) {
  const getPostSlug = (title) => {
    if (title) {
      return title.replace(/ /g, '_');
    }
  };
  return `<?xml version="1.0" encoding="UTF-8"?>
   <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
     <url>
       <loc>${EXTERNAL_DATA_URL}</loc>
     </url>
     <url>
       <loc>${EXTERNAL_DATA_URL}/contact-us</loc>
     </url> 
      <url>
       <loc>${EXTERNAL_DATA_URL}/blog</loc>
     </url>
     ${posts
       ?.map((post) => {
         const slug = getPostSlug(post?.attributes?.slug);
         return `
      <url>
          <loc>${EXTERNAL_DATA_URL}/blog/post/${slug}</loc>
      </url>
    `;
       })
       .join('')} 
       ${pages
         ?.map((page) => {
           const slug = page?.attributes?.slug;
           return `
      <url>
          <loc>${EXTERNAL_DATA_URL}/pages/${slug}</loc>
      </url>
    `;
         })
         .join('')}
   </urlset>
 `;
}

function SiteMap() {
  // getServerSideProps will do the heavy lifting
}

export async function getServerSideProps({ res }) {
  const response = await getSlug();

  const posts = response?.blogPosts?.data;
  const pages = response?.staticPages?.data;
  const sitemap = generateSiteMap(posts, pages);

  res.setHeader('Content-Type', 'text/xml');
  // we send the XML to the browser
  res.write(sitemap);
  res.end();

  return {
    props: {
    },
  };
}

export default SiteMap;
