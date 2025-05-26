import React from 'react';
const EXTERNAL_DATA_URL = 'https://affilio.ir';
import { requestAllPosts } from '@/api/query/blogPosts';
import { getSlug } from '@/api/query/shared';
/**
 * @param {Array<{params:{category:string,post:string}}>} postsPaths
 * @param {Array} posts
 * @param {Array} pages
 */
function generateSiteMap(posts, pages, postsPaths) {
  const getSlugName = (title) => {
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
     ${postsPaths
       .map(
         ({ params: { category, post } }) => `
    <url><loc>${`${EXTERNAL_DATA_URL}/blog/${category || 'post'}/${post}`}</loc></url>
    `,
       )
       .join('')}

       ${pages
         ?.map((page) => {
           const slug = getSlugName(page?.attributes?.slug);
           return `
      <url>
          <loc>${EXTERNAL_DATA_URL}/${slug}</loc>
      </url>
    `;
         })
         .join('')}
   </urlset>
 `;
}

const SiteMap = () => {
  return null;
};

export default SiteMap;

export async function getServerSideProps({ res }) {
  const response = await getSlug();
  const allPostsResponse = await requestAllPosts();

  const posts = response?.blogPosts?.data;
  const pages = response?.staticPages?.data;
  const postsPaths = allPostsResponse?.blogPosts?.data?.flatMap((post) => {
    const categories = post?.attributes?.categories?.data || [];

    return categories.map((category) => ({
      params: {
        category: category.attributes.slug,
        post:
          post.attributes.english_slug ||
          post.attributes.title.replace(/ /g, '_'),
      },
    }));
  });
  const sitemap = generateSiteMap(posts, pages, postsPaths);

  res.setHeader('Content-Type', 'text/xml');
  // we send the XML to the browser
  res.write(sitemap);
  res.end();

  return {
    props: {},
  };
}
