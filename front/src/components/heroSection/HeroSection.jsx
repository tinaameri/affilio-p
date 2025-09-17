import { useState, useEffect } from 'react';
import {
  Text,
  Box,
  Flex,
  Skeleton,
  Title,
  Container,
  Center,
  AspectRatio,
} from '@mantine/core';
import Layout from '@/components/LayoutComponent';
import { useMediaQuery } from '@mantine/hooks';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import Markdown from '@/components/Markdown';
import ButtonComponent from '@/components/button/Button';
import classes from '@/components/heroSection/HeroSection.module.scss';
import { useRouter } from 'next/router';
import Image from 'next/image';
import { cleanAlt } from '@/utils/helpers';
import dynamic from 'next/dynamic';

const DarkBubble = dynamic(() => import('@/components/heroSection/DarkBubble'));
const Bubble = dynamic(() => import('@/components/heroSection/Bubble'));

export default function HeroSection(props) {
  const {
    topTitle,
    title,
    top_subtitle,
    subtitle,
    button,
    src,
    image,
    topTitleColor,
    bg,
    lottie,
    color,
    type,
  } = props;

  const largerSmallScreen = useMediaQuery('(min-width: 37.5em)');
  const smallerXsScreen = useMediaQuery('(max-width: 22.5em)');
  const smallerLgScreen = useMediaQuery('(max-width: 75em)');
  const mediumScreen = useMediaQuery('(max-width: 64em)');

  // const [showComponent, setShowComponent] = useState(true);
  const [media, setMedia] = useState(src || null);

  useEffect(() => {
    if (src && src !== media) {
      setMedia(null);
      setTimeout(() => {
        setMedia(src);
      }, 500);
    }
  }, [src, media]);

  // useEffect(() => {
  //   const handleResize = () => {
  //     setShowComponent(window.innerHeight >= 500);
  //   };
  //   window.addEventListener('resize', handleResize);
  //   return () => window.removeEventListener('resize', handleResize);
  // }, []);

  const router = useRouter();
  const home = router.pathname === '/';

  // تابع برای محاسبه ابعاد تصویر بر اساس سایز صفحه
  const getImageDimensions = () => {
    if (smallerXsScreen) {
      return { width: 240, height: 290 };
    } else if (mediumScreen) {
      return { width: 320, height: 386 };
    } else if (smallerLgScreen) {
      return { width: 360, height: 435 };
    }
    return { width: 480, height: 579 };
  };

  const { width, height } = getImageDimensions();

  return (
    <>
      <Layout
        containerClassName={classes.wrapper}
        className={`${classes.innerWrapper} ${classes.heroGradient}`}
        fluid
        bgFluid={bg}
        mtFluid={smallerXsScreen ? '78px' : smallerLgScreen ? '80px' : '85px'}
        ptFluid="xl"
        pbFluid={home ? '100px' : '50px'}
      >
        <Container w="100%" size="xl">
          <Flex
            direction={{ base: 'column', lg: 'row' }}
            align="center"
            justify="space-between"
            gap={{ base: 'xl', lg: '2rem' }}
          >
            <Box className={classes.content}>
              {topTitle && (
                <Text
                  className={classes.animateSlideUp}
                  fz={smallerXsScreen ? '14px' : '16px'}
                  color={topTitleColor}
                  mb="md"
                >
                  <Markdown text={topTitle} />
                </Text>
              )}
              <Box className={classes.title}>
                <Title
                  order={1}
                  className={classes.animateSlideUp}
                  style={{ animationDelay: '0.2s' }}
                  color={color ?? 'primary.4'}
                >
                  <Markdown text={title} />
                </Title>
              </Box>
              {top_subtitle && (
                <Text
                  className={classes.animateSlideUp}
                  style={{ animationDelay: '0.3s' }}
                  component="p"
                  mt="xl"
                  fw="700"
                  fz={largerSmallScreen ? 'lg' : 'sm'}
                  color={color}
                >
                  {top_subtitle}
                </Text>
              )}
              <Box className={classes.subtitle}>
                {subtitle && (
                  <Text
                    className={classes.animateSlideUp}
                    style={{ animationDelay: '0.4s' }}
                    w={{ base: '100%', sm: '90%' }}
                    my={smallerXsScreen ? 'xs' : 'xl'}
                    color={color}
                    fz={largerSmallScreen ? 'lg' : 'md'}
                    fw="400"
                    lh="1.7"
                  >
                    <Markdown text={subtitle} />
                  </Text>
                )}
              </Box>
              <Box className={classes.button}>
                {button && (
                  <Flex
                    className={`${classes.animateSlideUp}`}
                    style={{ animationDelay: '0.5s' }}
                    gap="md"
                    wrap="wrap"
                  >
                    {button?.map((btn, index) => (
                      <Box key={index}>
                        <ButtonComponent
                          type={btn?.type}
                          href={btn?.link}
                          title={btn?.title}
                          targetBlank={btn?.newPage}
                        />
                      </Box>
                    ))}
                  </Flex>
                )}
              </Box>
            </Box>
            <Center
              className={classes.animateFadeIn}
              style={{ animationDelay: '0.6s' }}
              w="100%"
            >
              {image === undefined ? (
                <Skeleton height="600px" width="50%" radius="lg" />
              ) : media && lottie === true ? (
                <DotLottieReact
                  autoplay
                  loop
                  src={media}
                  style={{ height: '100%', width: '100%', zIndex: '999' }}
                />
              ) : media ? (
                <Center w="100%">
                  <AspectRatio ratio={1} className={classes.imageWrapper}>
                    <Image
                      src={media}
                      alt={cleanAlt(title)}
                      width={width}
                      height={height}
                      sizes="(max-width: 360px) 240px, (max-width: 768px) 320px, (max-width: 1200px) 360px, 480px"
                      priority
                      quality={75}
                      className={classes.heroImage}
                      style={{
                        width: '100%',
                        height: 'auto',
                        margin: '0 auto',
                        maxWidth: `${width}px`,
                      }}
                    />
                  </AspectRatio>
                </Center>
              ) : (
                <Skeleton height="400px" width="50%" radius="lg" />
              )}
            </Center>
          </Flex>
        </Container>
      </Layout>
      {type === 'dark' ? <DarkBubble /> : <Bubble />}
    </>
  );
}
