import React from 'react';
import { LocalBusinessJsonLd, LogoJsonLd, NextSeo } from 'next-seo';
import Head from 'next/head';
import { IMAGES_BASE_UR } from '@/api/clinet';
import { useRouter } from 'next/router';
import {
  MetaSocial,
  SameAsSocialLink,
  getTypeOfImage,
} from '@/components/seo/Meta';

export default function Seo({ seo, localHeroImage, config, metaTitle }) {
  const router = useRouter();
  const localLogo = config?.logo?.header?.data?.attributes?.url;
  const logo = IMAGES_BASE_UR + localLogo;
  const heroImage = IMAGES_BASE_UR + localHeroImage;
  const typeOfImage = seo?.metaImage?.data?.attributes?.url.split('.').pop();

  return (
    <>
      <Head>
        {seo?.structuredData !== null && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(seo?.structuredData),
            }}
          />
        )}
        <link rel="preload" href={heroImage} as="image" />
      </Head>
      <LogoJsonLd logo={logo} url={`${IMAGES_BASE_UR}`} />
      {router?.asPath !== '/blog' && (
        <NextSeo
          title={seo?.metaTitle || metaTitle}
          description={seo?.metaDescription}
          additionalMetaTags={MetaSocial({ seo })}
          canonical={seo?.canonicalURL}
          // index={false}
          // noindex={true}
          // follow={false}
          // nofollow={true}
          // // follow={seo?.metaRobots?.follow === false ? false : true}
          // // nofollow={true}
          openGraph={{
            type: 'website',
            url: `${IMAGES_BASE_UR}${router.asPath}`,
            title: seo?.metaTitle || metaTitle,
            description: seo?.metaDescription,
            canonical: seo?.canonical ?? seo?.canonicalURL,
            images: [
              {
                url:
                  seo?.metaImage?.data?.attributes?.url === undefined
                    ? logo
                    : `${IMAGES_BASE_UR}${seo?.metaImage?.data?.attributes?.url}`,
                width: 600,
                height: 700,
                alt: metaTitle,
                type: getTypeOfImage(typeOfImage),
              },
            ],
          }}
        />
      )}
      <LocalBusinessJsonLd
        type="Company"
        id={`${IMAGES_BASE_UR}`}
        name={config?.site_name}
        description={seo?.metaDescription}
        url={`${IMAGES_BASE_UR}`}
        telephone="021 4300 0086"
        address={{
          streetAddress: 'انتهای کوچه ۱۱, پلاک ۱۵',
          addressLocality: 'شهرک غرب',
          addressRegion: 'تهران',
          postalCode: '1465754461',
          addressCountry: 'ایران',
        }}
        geo={{
          latitude: '35.759507405250496',
          longitude: '51.3752609875386',
        }}
        images={logo}
        sameAs={SameAsSocialLink({ config })}
        openingHours={[
          {
            opens: '08:00',
            closes: '20:00',
            dayOfWeek: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday'],
            validFrom: '2019-12-23',
            validThrough: '2020-04-02',
          },
          {
            opens: '08:00',
            closes: '20:00',
            dayOfWeek: 'Saturday',
            validFrom: '2019-12-23',
            validThrough: '2020-04-02',
          },
        ]}
      />
    </>
  );
}
