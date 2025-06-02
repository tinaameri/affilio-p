import React from 'react';
import Layout from '@/components/LayoutComponent';
import { Text, Title, Grid, Flex, Box, Skeleton } from '@mantine/core';
import { Fade } from 'react-reveal';
import { IMAGES_BASE_UR } from '@/api/clinet';
import ButtonComponent from '../button/Button';
import Heading from '../Heading';
import Bubble from './Bubble';
import classes from '@/components/card/card.module.scss';
import { DotLottiePlayer } from '@dotlottie/react-player';
import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function TopImageCard(props) {
  const {
    src,
    title,
    description,
    //imageHeight,
    //imageWidth,
    lottie,
    textAlign,
    button,
    three_column,
    text_color,
    step_number,
    description_color,
  } = props;
  const [media, setMedia] = useState(src);

  useEffect(() => {
    if (src !== media) {
      setMedia(null);
      setTimeout(() => {
        setMedia(src);
      }, 500);
    }
  }, [src]);

  return (
    <>
      <Grid.Col
        xs={12}
        sm={12}
        md={6}
        lg={three_column ? 4 : 6}
        xl={three_column ? 4 : 6}
        mb="0"
        mx="auto"
        className={step_number && classes.step}
      >
        <Fade top distance="10%" duration={1000}>
          {/* <span className={classes.dashed}></span> */}

          <Grid>
            <Grid.Col
              xs={12}
              sm={12}
              md={12}
              lg={12}
              xl={12}
              m="auto"
              align="center"
            >
              {media && lottie ? (
                <>
                  <Box pos="relative" h="195px" w="100%">
                    <DotLottiePlayer
                      autoplay
                      loop
                      mode="normal"
                      src={media}
                      style={{ height: '100%', width: '100%', zIndex: '999' }}
                    />
                  </Box>
                </>
              ) : (
                // <figure
                //   className={
                //     !step_number && three_column && 'back-mini-img flex-center'
                //   }
                // >
                //   <img
                //     src={media}
                //     loading="lazy"
                //     alt={title}
                //     height={!step_number && three_column ? '32px' : 'auto'}
                //     width="100%"
                //   />
                // </figure>
                <Box
                  className={
                    !step_number && three_column && 'back-mini-img flex-center'
                  }
                >
                  {media ? (
                    <Image
                      src={media}
                      height={!step_number && three_column ? '300px' : '300px'}
                      width={500}
                      fit="contain"
                      alt={title}
                    />
                  ) : (
                    <Skeleton height="300px" radius="lg" />
                  )}
                </Box>
              )}
            </Grid.Col>

            <Grid.Col
              xs={12}
              sm={12}
              md={12}
              lg={12}
              xl={12}
              align={textAlign}
              mt="lg"
            >
              {/* <Title order={4} color='primary.4' mb='sm'>
                                {header}

                            </Title>     */}

              <Title order={3} color={text_color}>
                {step_number && (
                  <Text component="span" color="primary.0" pr="2px">
                    {step_number}
                  </Text>
                )}

                {title}
              </Title>
              <Text
                component="p"
                color={description_color}
                mih="120px"
                mah="170px"
                mt="xl"
              >
                {/* {textSplitter({ text: description, style: { pt: "xl" } })} */}
                {description}
              </Text>
              {Object.keys(button).length !== 0 && (
                <Flex mt="40px" className="flex-wrap">
                  {button?.map((button, index) => (
                    <Box mt="sm" key={index}>
                      <ButtonComponent
                        mr="xs"
                        key={index}
                        type={button?.type}
                        href={button?.link}
                        title={button?.title}
                        targetBlank={button?.newPage}
                      />
                    </Box>
                  ))}
                </Flex>
              )}
            </Grid.Col>
          </Grid>
        </Fade>
      </Grid.Col>
    </>
  );
}

export function TopImageCardItems({
  cardContent,
  content,
  imageWidth,
  imageHeight,
  bgSection,
  heading_color,
  text_color,
  description_color,
}) {
  const step_number = Object?.values(cardContent).map(
    (card) => card?.step_number,
  );

  return (
    <>
      <Layout pb={step_number ? '40px' : '10px'} fluid bgFluid={bgSection}>
        {content?.heading_title && (
          <Heading
            title={content?.heading_title}
            description={content?.heading_description}
            heading_color={heading_color}
            pt={step_number && '80px'}
          />
        )}
        {Object?.values(cardContent).map((card, index) => (
          <TopImageCard
            key={index}
            header={card?.header}
            title={card?.title}
            description={card?.description}
            src={`${IMAGES_BASE_UR}${card?.image?.data?.attributes?.url}`}
            imageWidth={imageWidth}
            imageHeight={imageHeight}
            textAlign={
              !card?.step_number && content?.three_column ? 'center' : 'right'
            }
            button={card?.button}
            three_column={content?.three_column}
            text_color={text_color}
            description_color={description_color}
            step_number={card?.step_number}
            lottie={card?.lottie_image_animation}
            // button_1_title={card?.button_1_title}
            // button_1_link={card?.button_1_link}
            // button_1_newPage={card?.button_1_newPage}
            // button_1_type={card?.button_1_type}
            // button_2_title={card?.button_2_title}
            // button_2_link={card?.button_2_link}
            // button_2_newPage={card?.button_2_newPage}
            // button_2_type={card?.button_2_type}
          />
        ))}
        <Bubble />
      </Layout>
    </>
  );
}
