import { Autoplay, FreeMode } from 'swiper/modules';
import 'swiper/css';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Box, Grid } from '@mantine/core';
//import Image from 'next/image';
import { IMAGES_BASE_UR } from '@/api/clinet';
import 'swiper/css/free-mode';
import Heading from '@/components/Heading';
//import { pages } from 'public/assets/contentJson';
import Layout from '../LayoutComponent';
import { useRouter } from 'next/router';
import Bubble from '@/components/carousel/Bubble';
import Image from 'next/image';

export default function CustomersCarousel({
  customers,
  heading_title,
  bg,
  heading_color,
}) {
  const router = useRouter();
  const home = router.asPath === '/';
  return (
    <Layout
      fluid
      bgFluid={bg}
      sxFluid={{ position: 'relative', zIndex: '-1' }}
      py="xl"
    >
      <Heading title={heading_title} heading_color={heading_color} />
      <Grid.Col xs={12}>
        <Box>
          <Swiper
            //slidesPerView={6}
            //spaceBetween={10}
            freeMode={true}
            autoplay={{
              delay: 1000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            breakpoints={{
              400: {
                slidesPerView: 2,
                spaceBetween: 40,
              },

              660: {
                slidesPerView: 3,
                //spaceBetween: 40,
              },
              991: {
                slidesPerView: 4,
                //spaceBetween: 40,
              },
              1024: {
                slidesPerView: home ? 6 : 4,
                //spaceBetween: 40,
              },
            }}
            lopp
            modules={[FreeMode, Autoplay]}
            className={`"mySwiper"  ${customers?.length < 4 && 'slide-center'}`}
          >
            {customers?.map((item, index) => (
              <SwiperSlide key={index}>
                <Box pb="50px" h="160px" className="flex-center">
                  <Box
                    className={`flex-center customer-box ${
                      home && 'customer-box-mini'
                    } `}
                  >
                    <Image
                      src={`${IMAGES_BASE_UR}${item?.attributes?.url}`}
                      style={{
                        objectFit: 'contain',
                        width: '70%',
                        height: 'auto',
                      }}
                      alt={item?.attributes?.alt}
                      height={45}
                      width={100}
                    />
                  </Box>
                  {/* <figure
                    className={`flex-center customer-box ${
                      home && 'customer-box-mini'
                    } `}
                  >
                    <img
                      height="auto"
                      width="70%"
                      loading="lazy"
                      //className="white-images"
                      alt={item?.attributes?.alt}
                      src={`${IMAGES_BASE_UR}${item?.attributes?.url}`}
                    />
                  </figure> */}
                </Box>
              </SwiperSlide>
            ))}
          </Swiper>
        </Box>
      </Grid.Col>
      {!home && <Bubble />}
    </Layout>
  );
}
