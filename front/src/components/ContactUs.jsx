import { Container, Box, Grid, Text } from '@mantine/core';
// import Image from 'next/image'
//import { content } from 'public/assets/contentJson';
import React from 'react';
import ButtonComponent from './Button';
import Layout from '@/components/LayoutComponent';
import { useMediaQuery } from '@mantine/hooks';
import { DotLottiePlayer } from '@dotlottie/react-player';

export default function ContactUs({
  bg,
  img,
  description,
  buttonType,
  buttonTitle,
  buttonLink,
  targetBlank,
}) {
  // const contact = content?.contact_us_component
  // const button = content?.contact_us_component?.button[0]
  const largerScreen = useMediaQuery('(min-width:64em)');
  //const smallerXsScreen = useMediaQuery('(max-width: 22.5em)');
  //const smallerLgScreen = useMediaQuery('(max-width: 75em)');
  return (
    <Container
      fluid
      bg={bg}
      pos="relative"
      mt="xl"
      //h={!largerScreen ? '450px' :'255px' }
    >
      <Layout>
        <Grid.Col
          xs={12}
          md={12}
          lg={5}
          orderXs={1}
          orderLg={0}
          pb="0"
          //h={!largerScreen ? '281px' :'145%'}
          //</Layout>h={!largerScreen && '250px'  }
        >
          <Box
            pos={{ lg: 'absolute' }}
            sx={{ transform: 'translateY(1px)' }}
            bottom="-1px"
            right={!largerScreen ? 'calc(50% - 87px) ' : 'unset'}
            left={!largerScreen ? 'unset' : '0'}
            //h={!largerScreen ? '300px' :'145%'}
          >
            {/* <Image
              src={img}
              width="100%"
              height={largerScreen ? '300px' : '194px'}
              alt="contact-us"
              fit="contain"
            /> */}
            <DotLottiePlayer
              autoplay
              loop
              mode="normal"
              src={img}
              style={{
                height: '100%',
                width: largerScreen ? '121%' : '50%',
                margin: '0 auto',
                zIndex: '999',
              }}
            />
            {/* <Image src={contact?.img} objectFit='contain' layout='fill' /> */}
          </Box>
        </Grid.Col>
        <Grid.Col
          xs={12}
          md={12}
          lg={7}
          pb={largerScreen ? '110px' : '20px'}
          pt="40px"
        >
          <Text component="p" fz="22px" fw="800" mb="30px">
            {description}
          </Text>
          <ButtonComponent
            type={buttonType}
            href={buttonLink}
            title={buttonTitle}
            targetBlank={targetBlank}
          />
        </Grid.Col>
      </Layout>
    </Container>
  );
}
