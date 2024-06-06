import { BASE_URL, IMAGES_BASE_UR } from '@/api/clinet';
import { ArticleJsonLd, NextSeo } from 'next-seo';
import Head from 'next/head';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { MetaSocial, getTypeOfImage } from '@/components/seo/Meta';

export default function PostSeo({ post, seo }) {
  const router = useRouter();
  const postImageLocal = post?.featuredImage?.data?.attributes?.url;
  const [postImage, setPostImage] = useState('');
  useEffect(() => {
    setPostImage(IMAGES_BASE_UR + postImageLocal);
  }, [postImageLocal]);

  const typeOfImage = postImageLocal?.split('.').pop();
  const metaPostImage =
    seo === null || seo?.metaImage?.data === undefined
      ? postImage
      : IMAGES_BASE_UR + seo?.metaImage?.data?.attributes?.url;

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
        url={BASE_URL + router?.asPath}
        title={post?.title}
        images={postImage}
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
            url: postImage,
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
          url: `${BASE_URL}${router.asPath}`,
          type: 'Article',
          article: {
            publishedTime: post?.publishedAt,
            modifiedTime: post?.date || post?.publishedAt,
          },
          images: [
            {
              url: metaPostImage,
              width: 850,
              height: 450,
              type: getTypeOfImage(typeOfImage),
              alt: post?.title,
            },
          ],
        }}
      />
    </>
  );
}
