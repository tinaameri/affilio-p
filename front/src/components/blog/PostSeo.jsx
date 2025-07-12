import { BASE_URL, IMAGES_BASE_UR } from '@/api/clinet';
import { ArticleJsonLd, NextSeo } from 'next-seo';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { MetaSocial, getTypeOfImage } from '@/components/seo/Meta';

export default function PostSeo({ post, seo, config }) {
  const router = useRouter();
  const localLogo = config?.logo?.header?.data?.attributes?.url;
  const logo = IMAGES_BASE_UR + localLogo;
  const postImageLocal = post?.featuredImage?.data?.attributes?.url;
  const metaPostImage = seo?.metaImage?.data?.attributes?.url;
  // const [postImage, setPostImage] = useState(null);
  let currentPostImage = '';

  // useEffect(() => {
  //   if (metaPostImage) {
  //     setPostImage(IMAGES_BASE_UR + metaPostImage);
  //   } else if (postImageLocal) {
  //     setPostImage(IMAGES_BASE_UR + postImageLocal);
  //   } else {
  //     setPostImage(logo);
  //   }
  // }, [postImageLocal, metaPostImage, logo, post?.featuredImage]);

  if (metaPostImage) {
    currentPostImage = IMAGES_BASE_UR + metaPostImage;
  } else if (postImageLocal) {
    currentPostImage = IMAGES_BASE_UR + postImageLocal;
  } else {
    currentPostImage = logo;
  }

  const typeOfImage = postImageLocal?.split('.').pop();
  const socialDescription = seo?.metaDescription;
  const socialTitle = seo?.metaTitle || post?.title;
  // const metaPostImage =
  //   seo === null || seo?.metaImage?.data === undefined
  //     ? postImage
  //     : IMAGES_BASE_UR + seo?.metaImage?.data?.attributes?.url;
  const socialImage = currentPostImage;

  return (
    <>
      {(JSON.stringify(seo?.structuredData) !== null ||
        JSON.stringify(seo?.structuredData) !== undefined) && (
        <>
          <Head>
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(seo?.structuredData),
              }}
            />
          </Head>
        </>
      )}
      <Head>
        <link rel="preload" href={currentPostImage} as="image" />
      </Head>
      <ArticleJsonLd
        useAppDir={false}
        url={BASE_URL + decodeURI(router?.asPath)}
        title={socialTitle}
        images={currentPostImage}
        datePublished={post?.publishedAt}
        dateModified={post?.date || post?.publishedAt}
        description={seo?.metaDescription}
        isAccessibleForFree={true}
      />

      <NextSeo
        type="Article"
        title={socialTitle}
        description={seo?.metaDescription}
        // canonical={
        //   seo?.canonicalURL || BASE_URL + '/blog/post/' + router?.query?.slug
        // }
        keywords={seo?.keywords}
        canonical={seo?.canonicalURL || BASE_URL + decodeURI(router?.asPath)}
        images={[
          {
            url: currentPostImage,
          },
        ]}
        additionalMetaTags={MetaSocial({
          socialTitle,
          socialDescription,
          socialImage,
          siteName: config?.site_name,
        })}
        // index={seo?.metaRobots?.index === false ? false : true}
        // noindex={seo?.metaRobots?.index === false ? true : false}
        // follow={seo?.metaRobots?.follow === false ? false : true}
        // nofollow={seo?.metaRobots?.follow === false ? true : false}
        openGraph={{
          title: seo?.metaTitle ?? post?.title,
          description: seo?.metaDescription,
          url: BASE_URL + decodeURI(router?.asPath),
          canonical: seo?.canonicalURL || BASE_URL + decodeURI(router?.asPath),
          type: 'Article',
          article: {
            publishedTime: post?.publishedAt,
            modifiedTime: post?.date || post?.publishedAt,
          },
          images: [
            {
              url: currentPostImage,
              width: seo?.imageWidth || 1200,
              height: seo?.imageHeight || 630,
              type: getTypeOfImage(typeOfImage),
              alt: post?.title,
            },
          ],
        }}
      />
    </>
  );
}
