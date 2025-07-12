// CounterAnimation.js (نسخه ساده بدون Skeleton)
import CountUp, { useCountUp } from 'react-countup';
import Layout from '@/components/LayoutComponent';
import { Box, Flex, Grid, Text } from '@mantine/core';
import classes from '@/components/counterAnimation/CounterAnimation.module.scss';
import Bubble from '@/components/counterAnimation/Bubble';
import { pages } from 'public/assets/contentJson';
import { useRouter } from 'next/router';

const CounterAnimation = ({ content }) => {
  useCountUp({
    ref: 'counter',
    end: 1234567,
    enableScrollSpy: true,
    scrollSpyDelay: 1000,
  });
  
  const homeColorArray = ['social.5', 'social.3', 'social.4', 'social.2'];
  const colorArray = ['social.2', 'social.3', 'social.4'];
  const router = useRouter();
  const home = router.asPath === '/';

  // اگر content وجود نداشته باشد، چیزی نمایش نده
  if (!content || content.length === 0) {
    return null;
  }

  return (
    <>
      <Layout
        fluid
        bgFluid={home ? '#F2F6FE' : 'primary.6'}
        className={home && classes.wrapper}
        containerClassName={`${home && classes.homeContainer} radius-xl`}
        bgLayout={home && pages?.counter_bg}
        py="30px"
      >
        {content.map((item, index) => (
          <Grid.Col
            xs={12}
            md={6}
            lg={home ? 3 : 4}
            key={index}
            mb="xl"
            className={classes.counterItem}
            sx={{
              width: '100%',
            }}
          >
            <Box className={classes.counterBox}>
              <Flex
                fw="900"
                fz="36px"
                w="200px"
                h="50px"
                c={
                  home
                    ? homeColorArray[index % homeColorArray.length]
                    : colorArray[index % colorArray.length]
                }
                className={classes.counterValue}
                align="center"
                justify="flex-start"
              >
                <Text
                  component="span"
                  fw="600"
                  className={classes.counterPrefix}
                >
                  +
                </Text>
                <Text component="span" fw="600" className={classes.counterUnit}>
                  {item?.unit}
                </Text>
                <Text
                  component="span"
                  fw="600"
                  className={classes.counterNumber}
                  style={{
                    minWidth: '80px',
                    textAlign: 'right',
                    display: 'inline-block',
                  }}
                >
                  <CountUp
                    end={item?.count || 0}
                    enableScrollSpy
                    preserveValue
                    delay={0.2}
                    // ✅ شروع از 0 برای جلوگیری از layout shift
                    start={0}
                  />
                </Text>
              </Flex>
              <Text
                component="p"
                fw="500"
                fz="sm"
                c={home ? 'white' : 'primary.4'}
                pr="xl"
                className={classes.counterTitle}
              >
                {item?.title}
              </Text>
            </Box>
          </Grid.Col>
        ))}
        {home && <Bubble />}
      </Layout>
    </>
  );
};

export default CounterAnimation;