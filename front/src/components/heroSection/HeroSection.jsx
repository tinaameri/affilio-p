import { useState, useEffect } from 'react';
import {
  Text,
  Box,
  //Col,
  Flex,
  Skeleton,
  Title,
  Container,
} from '@mantine/core';
import Layout from '@/components/LayoutComponent';
import { useMediaQuery } from '@mantine/hooks';
//import Image from 'next/image';
import { DotLottiePlayer } from '@dotlottie/react-player';
import Markdown from '@/components/Markdown';
import ButtonComponent from '@/components/button/Button';
//import { ModalWithReducer } from '@/context/ModalProvider';
import classes from '@/components/heroSection/HeroSection.module.scss';
// import Bubble from '@/components/heroSection/Bubble';
// import DarkBubble from '@/components/heroSection/DarkBubble';
import { useRouter } from 'next/router';
import Image from 'next/image';
import { cleanAlt } from '@/utils/helpers';
import dynamic from 'next/dynamic';
const DarkBubble = dynamic(() => import('@/components/heroSection/DarkBubble'));
const Bubble = dynamic(() => import('@/components/heroSection/Bubble'));
// const DotLottiePlayer = dynamic(() => import('@dotlottie/react-player').then((module) => module.DotLottiePlayer));

export default function HeroSection(props) {
  const {
    topTitle,
    title,
    top_subtitle,
    subtitle,
    button,
    src,
    image,
    // href,
    topTitleColor,
    bg,
    // pyContent,
    lottie,
    color,
    type,
    // beforeSymbol,
    // afterSymbol,
  } = props;
  //   const xLargerScreen = useMediaQuery('(min-width: 88em)');
  // const largerLgScreen = useMediaQuery('(min-width: 90.1em)');
  //const largerMidScreen = useMediaQuery('(min-width: 64em)');
  const largerSmallScreen = useMediaQuery('(min-width: 37.5em)');
  const smallerXsScreen = useMediaQuery('(max-width: 22.5em)');
  const smallerLgScreen = useMediaQuery('(max-width: 75em)');
  //const midScreen = useMediaQuery('(max-width: 64em) and (min-width: 37.5em)');

  // eslint-disable-next-line no-unused-vars
  const [showComponent, setShowComponent] = useState(true);
  const [media, setMedia] = useState(src || null);

  useEffect(() => {
    if (src && src !== media) {
      setMedia(null);
      setTimeout(() => {
        setMedia(src);
      }, 500);
    }
  }, [src, media]);
  useEffect(() => {
    const handleResize = () => {
      setShowComponent(window.innerHeight >= 500);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  //const { dispatch } = useContext(ModalWithReducer);
  const router = useRouter();
  const home = router.pathname === '/';

  // const openDemoRequest = () => {
  //   dispatch({ type: 'DEMO' });
  // };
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
        <Container size="xl">
          <Flex
            direction={{ base: 'column', lg: 'row' }}
            align="center"
            justify="space-between"
            gap={{ base: 'xl', lg: '2rem' }}
          >
            <Box className={classes.content} w={{ base: '100%', lg: '50%' }}>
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

            <Box
              className={classes.animateFadeIn}
              style={{ animationDelay: '0.6s' }}
              w={{ base: '100%', lg: '50%' }}
            >
              {image === undefined ? (
                <Skeleton height="400px" radius="lg" />
              ) : media && lottie === true ? (
                <Box h={smallerLgScreen ? '400px' : '506px'}>
                  <DotLottiePlayer
                    autoplay
                    loop
                    mode="normal"
                    src={media}
                    style={{ height: '100%', width: '100%', zIndex: '999' }}
                  />
                </Box>
              ) : media ? (
                <Box className={classes.imageWrapper}>
                  <Image
                    width={400}
                    height={600}
                    objectFit="contain"
                    src={media}
                    alt={cleanAlt(title)}
                    priority
                    loading="eager"
                    quality={80}
                    className={classes.heroImage}
                  />
                </Box>
              ) : (
                <Skeleton height="400px" radius="lg" />
              )}
            </Box>
          </Flex>
        </Container>
      </Layout>
      {type === 'dark' ? <DarkBubble /> : <Bubble />}
    </>
  );
}
