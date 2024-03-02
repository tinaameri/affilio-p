import { REVALIDATE_RATE } from '@/api/clinet';
import {
  Grid,
  Title,
  Flex,
  Text,
  Box,
  Breadcrumbs,
  Skeleton,
  BackgroundImage,
} from '@mantine/core';
import {
  getCategories,
  getSinglePost,
  requestAllPosts,
} from '@/api/query/blogPosts';
import Layout from '@/components/LayoutComponent';
import { useMediaQuery } from '@mantine/hooks';
import Link from 'next/link';
//import { IconChevronLeft } from '@tabler/icons-react';
import { IMAGES_BASE_UR } from '@/api/clinet';
import { ArticleJsonLd, NextSeo } from 'next-seo';
import { useRouter } from 'next/router';
import Head from 'next/head';
import DynamicPage from '@/components/DynamicPage';
import { pages } from 'public/assets/contentJson';
import BlogSection from '@/components/blog/BlogSection';

export async function getStaticPaths() {
  const response = await getCategories();

  return {
    //paths: slugs,
    paths: response?.map((category) => ({
      params: { slug: category?.attributes?.slug },
    })),
    fallback: true,
  };
}

export async function getStaticProps({ params }) {
  const slug = params.slug;
  const response = await getSinglePost(slug);
  const allPostsResponse = await requestAllPosts({});

  if (!response?.post) {
    return {
      notFound: true,
    };
  }
  return {
    props: {
      allPosts: allPostsResponse?.blogPosts?.data,
      post: response?.post?.attributes,
      config: response?.config?.data?.attributes,
    },
    revalidate: REVALIDATE_RATE,
  };
}

export default function Post({ post, allPosts }) {
  const router = useRouter();

  const smallerXsScreen = useMediaQuery('(max-width: 22.5em)');
  const smallerLgScreen = useMediaQuery('(max-width: 75em)');
  // const largerLgScreen = useMediaQuery('(min-width: 75em)');
  const largerSmallScreen = useMediaQuery('(min-width: 37.5em)');

  const items = [
    { title: 'صفحه اصلی', href: '/' },
    { title: 'اخبار', href: '/blog' },
  ];
  const currentCategory = post?.categories?.data?.length
    ? post?.categories?.data[0]
    : null;

  if (currentCategory) {
    items.push({
      title: currentCategory?.attributes?.title || '',
      href: `/blog/category/${currentCategory?.attributes?.slug}/page/1`,
    });
  }
  let options = { year: 'numeric', month: 'long', day: 'numeric' };
  let postDate = new Date(post?.date).toLocaleDateString('fa-IR', options);
  const twitterData =
    post?.seo?.metaSocial.find((item) => item.socialNetwork === 'Twitter') ||
    {};
  const facebookData =
    post?.seo?.metaSocial.find((item) => item.socialNetwork === 'Facebook') ||
    {};

  const additionalMetaTags = [
    {
      name: 'viewport',
      content: 'width=device-width, initial-scale=1',
    },
    {
      name: 'keywords',
      // eslint-disable-next-line no-undef
      content: post?.seo?.keywords,
    },
  ];
  if (facebookData?.title) {
    additionalMetaTags.push(
      {
        name: 'facebook:title',
        content: facebookData.title,
      },
      {
        name: 'facebook:description',
        content: facebookData.description,
      },
      {
        name: 'facebook:image',
        content: `${IMAGES_BASE_UR}${facebookData?.image?.data?.attributes?.url}`,
      },
    );
  }
  if (twitterData?.title) {
    additionalMetaTags.push(
      {
        name: 'twitter:title',
        content: twitterData?.title,
      },
      {
        name: 'twitter:description',
        content: twitterData?.description,
      },
      {
        name: 'twitter:image',
        content: `${IMAGES_BASE_UR}${twitterData?.image?.data?.attributes?.url}`,
      },
    );
  }

  let relatedPosts = allPosts?.filter(
    (item) =>
      item?.attributes?.categories?.data[0]?.attributes?.slug ===
      currentCategory?.attributes?.slug,
  );
  let relatedPostsData = relatedPosts?.filter(
    (item) => item?.attributes?.slug !== post?.slug,
  );

  return (
    <>
      {post?.seo?.structuredData !== null && (
        <Head>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(post?.seo?.structuredData),
            }}
          />
        </Head>
      )}
      <ArticleJsonLd
        type="Article"
        useAppDir={false}
        url={`${IMAGES_BASE_UR}${router?.asPath}`}
        title={post?.title}
        images={`${IMAGES_BASE_UR}${post?.featuredImage?.data?.attributes?.url}`}
        datePublished={post?.publishedAt}
        dateModified={post?.date || post?.publishedAt}
        description={post?.seo?.metaDescription}
        isAccessibleForFree={true}
      />
      <NextSeo
        title={post?.seo?.metaTitle || post?.title}
        description={post?.seo?.metaDescription}
        images={[
          {
            url: `${IMAGES_BASE_UR}${post?.featuredImage?.data?.attributes?.url}`,
          },
        ]}
        additionalMetaTags={additionalMetaTags}
        // index={post?.seo?.metaRobots?.index ?? true}
        // noindex={!post?.seo?.metaRobots?.index ?? false}
        // follow={post?.seo?.metaRobots?.follow ?? true}
        // nofollow={!post?.seo?.metaRobots?.follow ?? false}
        openGraph={{
          title: post?.seo?.metaTitle || post?.title,
          description: post?.seo?.metaDescription,
          url: `${IMAGES_BASE_UR}${router.asPath}`,
          type: 'Article',
          article: {
            publishedTime: post?.publishedAt,
            modifiedTime: post?.date || post?.publishedAt,
            //expirationTime: '2022-12-21T22:04:11Z',
          },
          images: [
            {
              url:
                post?.seo === null
                  ? `${IMAGES_BASE_UR}${post?.featuredImage?.data?.attributes?.url}`
                  : `${IMAGES_BASE_UR}${post?.seo?.metaImage?.data?.attributes?.url}`,
              width: 850,
              height: 450,
              alt: post?.title,
            },
          ],
        }}
      />
      <Layout
        fluid
        bgFluid={pages?.header_blog}
        mt={smallerXsScreen ? '78px' : smallerLgScreen ? '90px' : '97px'}
        pt={smallerLgScreen ? '40px' : '60px'}
      >
        <Grid.Col xs={12}>
          <Title
            order={1}
            className="icon-bottom"
            ta="center"
            my={largerSmallScreen ? '40px' : 'xl'}
          >
            {post?.title}
          </Title>
          <Flex justify="center" mb="15px">
            {/* <Text component='small'>Written by: {post.author?.node.name}</Text>
                        <Text component='span'>&#8226;</Text> */}
            <Text c="dimmed" fz="14px" component="small">
              آخرین به‌روزرسانی: {postDate}
            </Text>
          </Flex>
          <Box
            h={largerSmallScreen ? '420px' : '200px'}
            sx={{
              boxShadow: '-1px 1px 16px 2px rgba(27, 82, 176, 0.12)',
              borderRadius: '15px',
            }}
          >
            {post?.featuredImage?.data?.attributes?.url === undefined ? (
              // <Image
              //   //layout='responsive'
              //   fit="cover"
              //   withPlaceholder
              //   width="100%"
              //   alt={post?.title}
              //   height={largerSmallScreen ? '420px' : '200px'}
              //   radius="1rem"
              //   src={`${IMAGES_BASE_UR}${post?.featuredImage?.data?.attributes?.url}`}
              // />

              <Skeleton
                height={largerSmallScreen ? '420px' : '200px'}
                mt={6}
                width="100%"
                radius="1rem"
              />
            ) : (
              <BackgroundImage
                sx={{ borderRadius: '15px' }}
                src={`${IMAGES_BASE_UR}${post?.featuredImage?.data?.attributes?.url}`}
                h={largerSmallScreen ? '420px' : '200px'}
                py="20%"
                radius={'xl'}
              />
            )}
          </Box>
          <Flex align="center" mt="xl">
            <Breadcrumbs
              separator={
                <Box mx="sm" mt="2px">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="6"
                    height="10"
                    viewBox="0 0 6 10"
                    fill="none"
                  >
                    <path
                      d="M5 9L1 5L5 1"
                      stroke="#BCC9E2"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </Box>
              }
              mt="xs"
            >
              {items.map((item, index) => (
                <Text
                  fz="sm"
                  component={Link}
                  href={item?.href}
                  key={index}
                  lineClamp={1}
                >
                  {item?.title}
                </Text>
              ))}
            </Breadcrumbs>
            <Box m="15px 12px 0 13px">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="6"
                height="10"
                viewBox="0 0 6 10"
                fill="none"
              >
                <path
                  d="M5 9L1 5L5 1"
                  stroke="#BCC9E2"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </Box>

            <Text color="primary.1" fz="sm" mt="xs" lineClamp={1}>
              {post?.title || null}
            </Text>
          </Flex>
        </Grid.Col>
        <Grid.Col>
          <article className="article-post">
            <DynamicPage
              data={post?.page_dynamic_sections_blog}
              //seo={pageData?.seo}
              //posts={posts}
            />
          </article>
        </Grid.Col>
      </Layout>
      {relatedPostsData.length > 0 && (
        <BlogSection
          background="primary.6"
          posts={relatedPostsData}
          title={pages?.blog?.related_posts}
          //background={pages?.blog_section_bg}
          //background={INFO_COLOR[section?.background]}
          //button={section?.button}
          withButton={false}
        />
      )}
    </>
  );
}
