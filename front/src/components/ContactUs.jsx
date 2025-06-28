import { Box, Grid, Text } from '@mantine/core';
// import Image from 'next/image'
//import { content } from 'public/assets/contentJson';
import React from 'react';
import ButtonComponent from './button/Button';
import Layout from '@/components/LayoutComponent';
import { useMediaQuery } from '@mantine/hooks';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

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
  const midScreen = useMediaQuery('(max-width: 64em) and (min-width: 37.5em)');

  //const smallerXsScreen = useMediaQuery('(max-width: 22.5em)');
  //const smallerLgScreen = useMediaQuery('(max-width: 75em)');
  return (
    <Layout fluid bgFluid={bg} pbFluid={largerScreen ? '14px' : '0'}>
      <Grid.Col
        xs={12}
        md={12}
        lg={5}
        orderXs={1}
        orderLg={0}
        //pb="0"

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
          <DotLottieReact
            autoplay
            loop
            mode="normal"
            src={img}
            style={{
              height: '100%',
              width: largerScreen ? '115%' : midScreen ? '50%' : '70%',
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
        pb={largerScreen ? '70px' : '20px'}
        pt="50px"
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
  );
}
