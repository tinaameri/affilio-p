import React from 'react';
import DynamicPage from '@/components/DynamicPage';
// import { pages } from "public/assets/contentJson";
import { getSinglePage } from '@/api/query/staticPages';
import { REVALIDATE_RATE } from '@/api/clinet';

export async function getStaticProps({ res }) {
  const data = await getSinglePage('home');

  if (!data?.pageData) {
    return { notFound: true };
  }

  // تنظیم هدر Cache-Control
  if (res) {
    res.setHeader(
      'Cache-Control',
      'public, max-age=0, s-maxage=' +
        REVALIDATE_RATE +
        ', stale-while-revalidate=59',
    );
  }

  return {
    props: {
      ...data,
    },
    revalidate: REVALIDATE_RATE,
  };
}

export default function Home({ pageData, posts, config }) {
  return (
    <>
      <DynamicPage
        pageData={pageData}
        seo={pageData?.seo}
        posts={posts}
        config={config}
      />
    </>
  );
}
