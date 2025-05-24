import {
  strapiClient,
  gql,
  PAGINATION_POSTS_PER_PAGE,
  ALL_POSTS,
} from '@/api/clinet';
import { CONFIG_QUERY, SEO_QUERY } from './shared';

const BLOG_CATEGORIES = gql`
  blogCategories {
    data {
      attributes {
        slug
        title
        description
      }
    }
  }
`;

export const BLOG_POSTS = gql`
  query GET_PERPAGEPOST(
    $page: Int
    $size: Int
    $categoryName: String
    $search: String
    $title: String
    $english_slug: String
  ) {
    blog {
      data {
        id
        attributes {
          heading_title
          heading_description
          input_placeholder
          button
          latest_posts_title
          ${SEO_QUERY}
     
        }
      }
    }
    blogPosts(
      sort:"createdAt:desc"
      filters: {
        or: [
          #{ body: { contains: $search } },
           { title: { contains: $search } }]
        categories: { slug: { contains: $categoryName } }
        title: {eq: $title}
        english_slug: {eq: $english_slug}
      }
      pagination: { page: $page, pageSize: $size }
    ) {
      meta {
        pagination {
          total
          page
          pageSize
          pageCount
        }
      }
      data {
        attributes {
          title
          page_dynamic_sections_blog{
            __typename
            ... on ComponentPageSectionArticle{
              id
              body
              article_button{
                body
                button{
                  id
                  title
                  link
                  newPage
                  type
                }
              }
            }  
             ... on ComponentPageSectionButton{
                Button{
                  id
                  title
                  link
                  newPage
                  type
                }
            }
            
            ... on ComponentPageSectionAccordion{
              id
              heading_title
              accordion_item{
                id
                title
                description
              }
              
              
            }
            ... on ComponentPageSectionVideo {
              video {
                data {
                  attributes {
                    url
                  }
                }
              }
            }
          }
          slug: title
          date: publishedAt
          #body
          english_slug
          featuredImage {
            data {
              attributes {
                url
                caption
              }
            }
          }
          categories {
            data {
              attributes {
                title
                slug
              }
            }
          }
          ${SEO_QUERY}
        }
      }
    }

    ${BLOG_CATEGORIES}
    ${CONFIG_QUERY}
  }
`;
export const BLOG_POSTS_SECTION = gql`
  blogPosts(sort:"createdAt:desc") {
    data {
      id
      attributes {
        title
        slug: title
        date: publishedAt
        english_slug
        featuredImage {
          data {
            attributes {
              url
              caption
            }
          }
        }
        categories {
          data {
            attributes {
              title
              slug
            }
          }
        }
      }
    }
  }
`;
export async function requestPosts({
  categoryName,
  page,
  search,
  title,
  english_slug,
} = {}) {
  const params = {
    size: PAGINATION_POSTS_PER_PAGE,
    page: page || 1,
  };
  if (categoryName) {
    params.categoryName = categoryName;
  }
  if (search) {
    params.search = search;
  }
  if (title) {
    params.title = title;
  }
  if (english_slug) {
    params.english_slug = english_slug;
  }

  return await strapiClient.request(BLOG_POSTS, params);
}
export async function requestAllPosts({
  categoryName,
  page,
  search,
  title,
} = {}) {
  const params = {
    size: ALL_POSTS,
    page: page || 1,
  };
  if (categoryName) {
    params.categoryName = categoryName;
  }
  if (search) {
    params.search = search;
  }
  if (title) {
    params.title = title;
  }

  return await strapiClient.request(BLOG_POSTS, params);
}

export async function getCategories() {
  const response = await strapiClient.request(gql`{${BLOG_CATEGORIES}}`);
  return response?.blogCategories?.data || [];
}

export async function getSinglePost(slug) {
  const title = slug.replace(/_/g, ' ');
  const english_slug = slug;

  // اول با english_slug جستجو می‌کنیم
  let res = await requestPosts({ english_slug });

  // اگر با english_slug پیدا نشد، با title جستجو می‌کنیم
  if (res?.blogPosts?.meta?.pagination?.total !== 1) {
    res = await requestPosts({ title });
  }

  if (res?.blogPosts?.meta?.pagination?.total !== 1) {
    return null;
  } else {
    return { post: res?.blogPosts?.data[0], config: res?.config };
  }
}

export async function getPostSlugs() {
  const SLUG_LIST = gql`
    {
      blogPosts {
        data {
          attributes {
            title
            english_slug
          }
        }
      }
    }
  `;
  const response = await strapiClient.request(SLUG_LIST);
  const slugs = response?.blogPosts?.data?.map((post) => ({
    params: {
      slug: post.attributes.english_slug
        ? post.attributes.english_slug
        : post.attributes.title.replace(/ /g, '_'),
    },
  }));
  return slugs;
}
