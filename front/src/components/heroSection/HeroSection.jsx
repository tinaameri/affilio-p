import { useState, useEffect } from 'react';
import { Text, Box, Col, Flex, Skeleton, Title } from '@mantine/core';
import Layout from '@/components/LayoutComponent';
import { useMediaQuery } from '@mantine/hooks';
//import Image from 'next/image';
import { DotLottiePlayer } from '@dotlottie/react-player';
import Markdown from '@/components/Markdown';
import ButtonComponent from '@/components/button/Button';
//import { ModalWithReducer } from '@/context/ModalProvider';
import classes from '@/components/heroSection/HeroSection.module.scss';
import Bubble from '@/components/heroSection/Bubble';
import DarkBubble from '@/components/heroSection/DarkBubble';
import { useRouter } from 'next/router';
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
  const [media, setMedia] = useState(src);

  useEffect(() => {
    if (src !== media) {
      setMedia(null);
      setTimeout(() => {
        setMedia(src);
      }, 500);
    }
  }, [src]);
  useEffect(() => {
    const handleResize = () => {
      //setShowComponent(true);

      if (window.innerHeight < 500) {
        setShowComponent(false);
      } else {
        setShowComponent(true);
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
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
        className={classes.innerWrapper}
        fluid
        bgFluid={bg}
        mtFluid={smallerXsScreen ? '78px' : smallerLgScreen ? '80px' : '85px'}
        ptFluid="xl"
        pbFluid={home ? '100px' : '50px'}
        //ml={midScreen && '5%!important'}
      >
        <Col span={12} lg={6} px="0">
          <Box className={classes.content}>
            {topTitle && (
              <Text
                fz={smallerXsScreen ? '14px' : '16px'}
                color={topTitleColor}
              >
                <Markdown text={topTitle} />
              </Text>
            )}
            <Title order={1} mx="auto" w="100%" color={color ?? 'primary.4'}>
              <Markdown text={title} />
            </Title>
            {top_subtitle && (
              <Text
                component="p"
                mt="xl"
                fw="700"
                fz={largerSmallScreen ? 'lg' : 'sm'}
                color={color}
              >
                {top_subtitle}
              </Text>
            )}
            {subtitle && (
              <Text
                w={{ lg: '90%', md: '90%', sm: '78%', xs: '98%' }}
                my={smallerXsScreen ? 'xs' : 'xl'}
                color={color}
                fz={largerSmallScreen ? 'lg' : 'md'}
                fw="400"
              >
                <Markdown text={subtitle} />
              </Text>
            )}
            {button && (
              <Flex className={classes.button}>
                {button?.map((button, index) => (
                  <Box key={index} m={'xs'}>
                    <ButtonComponent
                      type={button?.type}
                      href={button?.link}
                      title={button?.title}
                      targetBlank={button?.newPage}
                    />
                  </Box>
                ))}
              </Flex>
            )}
          </Box>
        </Col>
        <Col span={12} lg={6} sx={{ alignSelf: 'center' }}>
          {image === undefined ? (
            <Skeleton height={'400px'} mt={6} width="100%" radius="1rem" />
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
          ) : (
            <figure className={classes.image}>
              <img
                src={media}
                width="auto"
                height="auto"
                loading="lazy"
                alt={title}
              />
            </figure>
          )}
        </Col>
      </Layout>
      {type === 'dark' ? <DarkBubble /> : <Bubble />}
    </>
  );
}
