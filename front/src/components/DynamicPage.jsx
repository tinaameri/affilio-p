import { Center, Container } from '@mantine/core';
//import styles from './page.module.scss'
import HeroSection from '@/components/heroSection/HeroSection';
//import CustomersCarousel from '@/components/CustomersCarousel';
//import Heading from '@/components/Heading';
import { pages } from '/public/assets/contentJson';
//import { Card } from '@/components/card';
//import BlogSection from '@/components/blog/BlogSection';
//import RequestDemo from '@/components/RequestDemo';
// import Bubble from '@/components/sections/homePage/Bubble'
//import { requestPosts, GRAPHQL_QUERY as QUERY } from '@/utils/posts';
import {
  HERO_BACKGROUNDS,
  CARD_BACKGROUNDS,
  VERTICAL_CARD_BACKGROUNDS,
  COLOR,
  INFO_COLOR,
  BACKGROUNDS,
} from '@/utils/constants';
//import Banner from '@/components/Banner';
//import Video from '@/components/Video';
//import Testimonial from '@/components/Testimonial';
//import ContactUs from '@/components/ContactUs';
//import Campaign from '@/components/Campaign';
import { IMAGES } from '@/utils/constants';
import React from 'react';
//import Carousel from '@/components/CustomersCarousel';
//import ImageCarousel from '@/components/carousel/CustomersImageCarousel';
//import CardBnanner from '@/components/card/CardBanner';
import { IMAGES_BASE_UR } from '@/api/clinet';
//import TimelineComponent from '@/components/timeline/TimelineComponent';
//import CounterAnimation from '@/components/counterAnimation/CounterAnimation';
//import { TopImageCardItems } from '@/components/card/TopImageCard';
//import BlogSection from '@/components/blog/BlogSection';
import AccordionComponent from './accordion/Accordion';
import { getKeyByValue } from '@/utils/helpers';
//import Tabs from '@/components/tabs/StepsTabs';
import Seo from '@/components/seo/Seo';
//import SimpleTextSection from '@/components/SimpleTextSection';
//import Article from './Article';
import ButtonComponent from './button/Button';
import Head from 'next/head';
import { useRouter } from 'next/router';
import dynamic from 'next/dynamic';

// —————— default-exported components ——————
const Banner = dynamic(() => import('@/components/Banner'));
const Video = dynamic(() => import('@/components/Video'));
const Testimonial = dynamic(() => import('@/components/Testimonial'));
const ContactUs = dynamic(() => import('@/components/ContactUs'));
const Campaign = dynamic(() => import('@/components/Campaign'));
const Carousel = dynamic(() => import('@/components/CustomersCarousel'));
const ImageCarousel = dynamic(
  () => import('@/components/carousel/CustomersImageCarousel'),
);
const CardBanner = dynamic(() => import('@/components/card/CardBanner'));
const TimelineComponent = dynamic(
  () => import('@/components/timeline/TimelineComponent'),
);
const CounterAnimation = dynamic(
  () => import('@/components/counterAnimation/CounterAnimation'),
);
const BlogSection = dynamic(() => import('@/components/blog/BlogSection'));
const SimpleTextSection = dynamic(
  () => import('@/components/SimpleTextSection'),
);
// if Button.js does a `export default Button`
const Tabs = dynamic(() => import('@/components/tabs/StepsTabs'));

// —————— named-exported components ——————
const TopImageCardItems = dynamic(() =>
  import('@/components/card/TopImageCard').then((mod) => mod.TopImageCardItems),
);
const Card = dynamic(() => import('@/components/card').then((mod) => mod.Card));
const Article = dynamic(() => import('./Article').then((mod) => mod.Article));
export default function DynamicPage({ pageData, config, seo, posts }) {
  const data =
    pageData?.page_dynamic_sections || pageData?.page_dynamic_sections_blog;
  const heroImage = data
    ?.filter((item) => item?.__typename === 'ComponentPageSectionHero')
    ?.map((item) => item?.media.data?.attributes?.url);
  const router = useRouter();
  return (
    <>
      {!router?.pathname.includes('/blog') && (
        <Head>
          <link
            rel="preload"
            href={`${IMAGES_BASE_UR}${heroImage}`}
            as="image"
          />
        </Head>
      )}
      <Seo seo={seo} config={config} metaTitle={pageData?.title} />
      <Container fluid className="w-100" size="xl" p="0">
        {data?.map((section, idx) => (
          <React.Fragment key={idx}>
            {
              // section.__typename === "ComponentPageSectionTopBanner" ? (
              //   <>
              //     {console.log(section, 'section')}

              //     <TopBanner
              //       content={section}
              //     />
              //   </>
              // ) :
              section.__typename === 'ComponentPageSectionHero' ? (
                <>
                  <Head>
                    <link
                      rel="preload"
                      href={`${IMAGES_BASE_UR}${section?.media?.data?.attributes?.url}`}
                      as="image"
                    />
                  </Head>
                  <HeroSection
                    bg={HERO_BACKGROUNDS[section?.heroBackground]}
                    title={section?.title}
                    subtitle={section?.sub_title}
                    src={`${IMAGES_BASE_UR}${section?.media?.data?.attributes?.url}`}
                    image={section?.media?.data?.attributes?.url}
                    //buttonType={section?.action?.type}
                    button={section?.action}
                    //link={section?.action?.link}
                    //targetBlank={!!section?.action?.newPage}
                    wordsAnimation={section?.words_animation}
                    lottie={section?.lottie_image_animation}
                    alt={`${IMAGES_BASE_UR}${section?.media?.data?.attributes?.alternativeText}`}
                    color={
                      getKeyByValue(
                        HERO_BACKGROUNDS,
                        HERO_BACKGROUNDS[section?.heroBackground],
                      ) === 'blue'
                        ? 'primary.6'
                        : 'primary.4'
                    }
                    type={
                      getKeyByValue(
                        HERO_BACKGROUNDS,
                        HERO_BACKGROUNDS[section?.heroBackground],
                      ) === 'blue'
                        ? 'dark'
                        : 'light'
                    }
                  />
                </>
              ) : section?.__typename === 'ComponentPageSectionSimpleText' ? (
                <div style={{ marginTop: 100 }}>
                  <SimpleTextSection body={section?.body} />
                </div>
              ) : section?.__typename === 'ComponentPageSectionInfo' ? (
                <Banner
                  title={section?.title}
                  color={INFO_COLOR[section?.color]}
                  py="40px"
                  wrapperBgColor={CARD_BACKGROUNDS[section.infoBackground]}
                  description={section.description}
                />
              ) : section?.__typename ===
                'ComponentPageSectionSellerCarousel' ? (
                <>
                  <Carousel
                    customers={section}
                    //className="white-images"
                  />
                </>
              ) : section?.__typename ===
                'ComponentPageSectionImageCarousel' ? (
                <>
                  <ImageCarousel
                    customers={section?.images?.data}
                    heading_title={section?.heading_title}
                    className="white-images"
                    bg={BACKGROUNDS[section?.carouselBackground]}
                    heading_color={
                      getKeyByValue(
                        BACKGROUNDS,
                        BACKGROUNDS[section?.carouselBackground],
                      ) === 'darkCircle'
                        ? 'white'
                        : 'primary.4'
                    }
                  />
                </>
              ) : section.__typename === 'ComponentPageSectionBanner' ? (
                <Banner
                  title={section?.title}
                  description={section?.description}
                  //customers={section?.data?.carousel}
                />
              ) : section.__typename === 'ComponentPageSection2ColWithImage' ? (
                <>
                  <Card
                    //colorEven="white"
                    bgSection={CARD_BACKGROUNDS[section.cardBackground]}
                    // variant="outline"
                    // btnColor="secondary.1"

                    content={section}
                    // color={
                    //   section.cardBackground === 'pattern' ? 'white' : null
                    // }
                  />
                </>
              ) : section?.__typename ===
                'ComponentPageSectionVerticalCardList' ? (
                <>
                  <TopImageCardItems
                    imageHeight={274}
                    imageWidth={299}
                    cardContent={section?.cards}
                    content={section}
                    bgSection={
                      VERTICAL_CARD_BACKGROUNDS[section?.verticalCardBackground]
                    }
                    heading_color={
                      getKeyByValue(
                        VERTICAL_CARD_BACKGROUNDS,
                        VERTICAL_CARD_BACKGROUNDS[
                          section?.verticalCardBackground
                        ],
                      ) === 'dark'
                        ? 'white'
                        : 'primary.4'
                    }
                    text_color={
                      getKeyByValue(
                        VERTICAL_CARD_BACKGROUNDS,
                        VERTICAL_CARD_BACKGROUNDS[
                          section?.verticalCardBackground
                        ],
                      ) === 'dark'
                        ? 'white'
                        : 'primary.4'
                    }
                    description_color={
                      getKeyByValue(
                        VERTICAL_CARD_BACKGROUNDS,
                        VERTICAL_CARD_BACKGROUNDS[
                          section?.verticalCardBackground
                        ],
                      ) === 'dark'
                        ? 'primary.9'
                        : 'primary.4'
                    }
                  />
                </>
              ) : section?.__typename === 'ComponentPageSectionBlogSection' ? (
                <>
                  {' '}
                  <BlogSection
                    posts={posts}
                    title={section?.heading_title}
                    background={pages?.blog_section_bg}
                    //background={INFO_COLOR[section?.background]}
                    button={section?.button}
                    withButton={true}
                  />
                </>
              ) : section.__typename === 'ComponentPageSectionVideo' ? (
                <>
                  <Video
                    content={section}
                    bgSection={CARD_BACKGROUNDS[section?.videoBackground]}
                  />
                </>
              ) : section.__typename === 'ComponentPageSectionCardBanner' ? (
                <CardBanner
                  bgBanner={`url(${IMAGES}/bg/bg-orange-pattern.png) left/100% no-repeat`}
                  title={section?.title}
                  description={section?.description}
                  heading_title={section?.heading_title}
                  heading_description={section?.heading_description}
                  image={`${IMAGES_BASE_UR}${section?.image?.data?.attributes?.url}`}
                  image_height={section?.image?.data?.attributes?.height}
                />
              ) : section?.__typename === 'ComponentPageSectionStepsTabs' ? (
                <>
                  <Tabs
                    heading_title={section?.heading_title}
                    heading_description={section?.heading_description}
                    tabsContent={section?.step}
                    background={CARD_BACKGROUNDS[section?.backgroundStepsTabs]}
                    type="steps"
                  />
                </>
              ) : section.__typename === 'ComponentPageSectionTestimonial' ? (
                <>
                  <Testimonial
                    testimonial={section}
                    bgSection={HERO_BACKGROUNDS[section?.testimonialBackground]}
                  />
                </>
              ) : section.__typename ===
                'ComponentPageSectionCreateCampaign' ? (
                <>
                  <Campaign
                    heading_title={section?.ht}
                    image_desktop={`${IMAGES_BASE_UR}${section?.image_desktop?.data?.attributes?.url}`}
                    image_mobile={`${IMAGES_BASE_UR}${section?.image_mobile?.data?.attributes?.url}`}
                  />
                </>
              ) : section.__typename === 'ComponentPageSectionContactUs' ? (
                <ContactUs
                  bg={COLOR[section?.contactUsBackground]}
                  img={`${IMAGES_BASE_UR}${section?.image.data?.attributes?.url}`}
                  description={section?.description}
                  buttonType={section?.button?.type}
                  buttonTitle={section?.button?.title}
                  buttonLink={section?.button?.link}
                  targetBlank={!!section?.button?.newPage}
                />
              ) : section.__typename ===
                'ComponentPageSectionTimelineSection' ? (
                <>
                  <TimelineComponent
                    heading_title={section?.headingTimeline}
                    content={section?.Item}
                  />
                </>
              ) : section.__typename === 'ComponentPageSectionCounter' ? (
                <>
                  <CounterAnimation
                    content={section?.Counter}
                    heading_title={section?.heading_title}
                  />
                </>
              ) : section?.__typename === 'ComponentPageSectionAccordion' ? (
                <>
                  <AccordionComponent
                    heading_title={section?.heading_title}
                    content={section?.accordion_item}
                  />
                </>
              ) : section?.__typename === 'ComponentPageSectionArticle' ? (
                <>
                  <Article content={section} />
                </>
              ) : section?.__typename === 'ComponentPageSectionButton' ? (
                <>
                  <Center my="xl">
                    <ButtonComponent
                      type={section?.Button?.type}
                      href={section?.Button?.link}
                      title={section?.Button?.title}
                      targetBlank={section?.Button?.newPage}
                    />
                  </Center>
                </>
              ) : // : section.__typename === "ComponentPageSectionContactUsInfo" ? (
              //   <>
              //     <ContactInfo
              //       content={section}

              //     // instagram={section?.data?.social?.instagram}
              //     // linkedin={section?.data?.social?.linkedin}
              //     />
              //     <RequestDemo demo={content?.section_request_demo} source='contact-us' py='40px' />

              //   </>
              // ) : section.__typename === "ComponentPageSectionContactUsForm" ?
              //   <> <RequestDemo demo={section} source='contact-us' py='40px' />
              //   </>
              null
            }
          </React.Fragment>
        ))}
      </Container>
    </>
  );
}
