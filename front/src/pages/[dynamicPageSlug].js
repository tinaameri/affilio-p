// import { NextSeo } from "next-seo";
// import DynamicPage from "@/components/sections/homePage/DynamicPage";
// import { pages } from "public/assets/contentJson";

// export async function getStaticPaths() {
//     const pageSlugs = ["push_notification", "banner-show", "about-us", "message", "retargeting","contact-us","home"]
//     return {
//         paths: pageSlugs.map((s) => (
//             {
//                 params: {
//                     dynamicPageSlug: s
//                 }
//             }
//         )),
//         fallback: false
//     }

// }

// export async function getStaticProps({ params }) {
//     const data = pages[params.dynamicPageSlug]
//     return {
//         props: {
//             data,
//         }
//     }
// }

// export default function Page({ data }) {
//     return (
//         <>
//             <NextSeo
//                 title={data.title}
//                 description={data.description}
//             />
//             <DynamicPage data={data.sections} />
//         </>
//     )
// }

import { getPagesSlugs, getSinglePage } from '@/api//query/staticPages';
import DynamicPage from '@/components/DynamicPage';
import { REVALIDATE_RATE } from '@/api/clinet';
import { useRouter } from 'next/router';
export async function getStaticProps({ params, res }) {
  const resData = await getSinglePage(params.dynamicPageSlug);

  if (!resData?.pageData) {
    return {
      notFound: true,
    };
  }

  try {
    // اگر می‌خوای هدر cache-control رو هم ست کنی (مثلا روی سرور custom)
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
        ...resData,
      },
      revalidate: REVALIDATE_RATE,
    };
  } catch (error) {
    // بهتره ارور رو console.log یا گزارش بدی
    console.error('Error in getStaticProps:', error);

    return {
      props: {},
      revalidate: REVALIDATE_RATE,
    };
  }
}
export async function getStaticPaths() {
  const pageSlugs = await getPagesSlugs();
  const data = {
    paths: pageSlugs?.map((s) => ({
      params: {
        dynamicPageSlug: s.attributes.slug,
      },
    })),

    fallback: 'blocking',
  };

  return data;
}

export default function Page({ pageData, posts, config }) {
  const router = useRouter();
  if (router.isFallback) {
    return <p>در حال بارگذاری...</p>;
  }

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
