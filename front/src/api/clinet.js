import { GraphQLClient, gql as _gql } from 'graphql-request';

// export const GRAPHQL_ENDPOINT = 'https://wapi1.smartech.ir/index.php?graphql=';
export const PAGINATION_POSTS_PER_PAGE = 16;
export const ALL_POSTS = 1600;
export const PAGINATION_SEARCH_POSTS_PER_PAGE = 100;
export const CMS_BASE_URL = process.env.NEXT_PUBLIC_CMS_BASE_URL;
export const GRAPHQL_STRAPI_ENDPOINT = `${CMS_BASE_URL}/graphql`;
export const IMAGES_BASE_UR = CMS_BASE_URL;
export const BASE_URL = 'https://affilio.ir';

// export const client = new GraphQLClient(GRAPHQL_ENDPOINT, { headers: {} });
// export default client;

export const strapiClient = new GraphQLClient(GRAPHQL_STRAPI_ENDPOINT, {
  headers: {},
});
// api/client.js - بهبود یافته
export const CACHE_TIMES = {
  STATIC_PAGES: 3600 * 24, // 1 ساعت
  BLOG_POSTS: 300 * 24, // 5 دقیقه
  CONTACT_US: 1800 * 24, // 30 دقیقه
  CONFIG: 7200 * 24, // 2 ساعت
  SLUGS: 3600 * 24, // 1 ساعت
};

export const cachedStrapiClient = {
  request: async (query, variables = {}, options = {}) => {
    // تشخیص نوع query برای تعیین زمان کش
    let cacheTime = options.cacheTime || 300;

    if (query.includes('staticPages')) {
      cacheTime = CACHE_TIMES.STATIC_PAGES;
    } else if (query.includes('blogPosts')) {
      cacheTime = CACHE_TIMES.BLOG_POSTS;
    } else if (query.includes('contactUs')) {
      cacheTime = CACHE_TIMES.CONTACT_US;
    } else if (query.includes('config')) {
      cacheTime = CACHE_TIMES.CONFIG;
    }

    const response = await fetch(GRAPHQL_STRAPI_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query,
        variables,
      }),
      next: {
        revalidate: cacheTime,
        tags: options.tags || ['strapi'],
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    if (data.errors) {
      throw new Error(data.errors[0].message);
    }

    return data.data;
  },
};

export const gql = _gql;

export const REVALIDATE_RATE = 3600 * 60;

// eslint-disable-next-line no-undef
// export const GRAPHQL_ENDPOINT = process.browser
//   ? '/graphql'
//   : 'https://wapi.usermost.com/index.php?graphql='; //TODO: load from env?
