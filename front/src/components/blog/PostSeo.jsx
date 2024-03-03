import { IMAGES_BASE_UR } from '@/api/clinet';
import { ArticleJsonLd, NextSeo } from 'next-seo';
import Head from 'next/head';
import { useRouter } from 'next/router';
import React from 'react';
import { MetaSocial } from '@/components/seo/MetaSocial';

export default function PostSeo({ post, seo, config }) {
  const router = useRouter();
  const localLogo = config?.logo?.header?.data?.attributes?.url;
  const logo = IMAGES_BASE_UR + localLogo;
  return (
    <>
      {seo?.structuredData !== null && (
        <Head>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(seo?.structuredData),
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
        description={seo?.metaDescription}
        isAccessibleForFree={true}
      />
      <NextSeo
        title={seo?.metaTitle || post?.title}
        description={seo?.metaDescription}
        canonical={seo?.canonicalURL}
        images={[
          {
            url: `${IMAGES_BASE_UR}${post?.featuredImage?.data?.attributes?.url}`,
          },
        ]}
        additionalMetaTags={MetaSocial({ seo })}
        // index={seo?.metaRobots?.index ?? true}
        // noindex={!seo?.metaRobots?.index ?? false}
        // follow={seo?.metaRobots?.follow ?? true}
        // nofollow={!seo?.metaRobots?.follow ?? false}
        openGraph={{
          title: seo?.metaTitle || post?.title,
          description: seo?.metaDescription,
          url: `${IMAGES_BASE_UR}${router.asPath}`,
          type: 'Article',
          article: {
            publishedTime: post?.publishedAt,
            modifiedTime: post?.date || post?.publishedAt,
          },
          images: [
            {
              url:
                seo === null
                  ? `${IMAGES_BASE_UR}${post?.featuredImage?.data?.attributes?.url}`
                  : `${IMAGES_BASE_UR}${seo?.metaImage?.data?.attributes?.url}`,
              width: 850,
              height: 450,
              alt: post?.title,
            },
          ],
        }}
      />
    </>
  );
}
