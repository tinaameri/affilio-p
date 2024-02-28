const EXTERNAL_DATA_URL = 'https://affilio.ir';
import { requestPosts } from '@/api/query/blogPosts';

function generateSiteMap(posts) {
  const getSlug = (title) => {
    if (title) {
      return title.replace(/ /g, '_');
    }
  };
  return `<?xml version="1.0" encoding="UTF-8"?>
   <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
     <!--We manually set the two URLs we know already-->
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
       .map(({ post }) => {
         const slug = getSlug(post?.attributes?.slug);
         return `
       <url>
           <loc>${`${EXTERNAL_DATA_URL}/${slug}`}</loc>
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
  // We make an API call to gather the URLs for our site
  const response = await requestPosts({});
  const posts = response?.blogPosts?.data;
  // We generate the XML sitemap with the posts data
  const sitemap = generateSiteMap(posts);

  res.setHeader('Content-Type', 'text/xml');
  // we send the XML to the browser
  res.write(sitemap);
  res.end();

  return {
    props: {
      posts,
    },
  };
}

export default SiteMap;
