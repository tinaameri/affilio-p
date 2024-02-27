import { Tabs, Box, Title, Text, Flex, Grid } from '@mantine/core';
//import { IconWallet, IconShoppingCart, IconPlane } from '@tabler/icons-react';
import { useRouter } from 'next/router';
//import Customers from '@/components/Customers';
//import Banner from '@/components/Banner';
import Markdown from '@/components/Markdown';
//import { IMAGES_BASE_UR } from '@/api/clinet';
import { useState, useEffect } from 'react';
import Layout from '../LayoutComponent';
import Heading from '../Heading';

export default function TabsTopImg({
  tabsContent,
  type,
  background,
  heading_title,
  heading_description,
}) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState(null);
  // const getIconForTab = (icon) => {
  //   switch (icon) {
  //     case 'plane':
  //       return <IconPlane size="40px" />;
  //     case 'wallet':
  //       return <IconWallet size="40px" />;
  //     case 'shopping':
  //       return <IconShoppingCart size="40px" />;
  //     default:
  //       return null;
  //   }
  // };
  useEffect(() => {
    const hashValue = router.asPath.split('#')[1];
    if (hashValue) {
      setActiveTab(hashValue);
    } else if (type === 'steps') {
      setActiveTab(tabsContent[0]?.menuLink);
    }
    const handleRouteChange = (url) => {
      const hashValue = url.split('#')[1];
      if (hashValue) {
        setActiveTab(hashValue);
      }
    };
    router.events.on('hashChangeComplete', handleRouteChange);
    return () => {
      router.events.off('hashChangeComplete', handleRouteChange);
    };
  }, []);
  return (
    <>
      <Layout bgFluid={background} fluid pb="100px">
        <Heading title={heading_title} description={heading_description} />
        <Grid.Col>
          <Tabs
            className={type === 'steps' ? 'stepsTap' : ''}
            value={activeTab}
            onTabChange={(value) => {
              router.push(`#${value}`);
              setActiveTab(value);
            }}
            color="secondary.0"
          >
            <Tabs.List grow position="center">
              {tabsContent.map((tab, index) => (
                <Tabs.Tab
                  key={index}
                  value={tab?.menuLink}
                  className="icon-secondary-color"
                >
                  <Flex
                    mih={109}
                    justify="space-around"
                    align="center"
                    direction="column"
                  >
                    <>
                      <Text component="span" fw="700" fz="lg">
                        {tab?.step_number}
                      </Text>
                    </>
                  </Flex>
                </Tabs.Tab>
              ))}
            </Tabs.List>

            {tabsContent?.map((tabs, index) => (
              <Tabs.Panel
                key={index}
                value={tabs?.menuLink}
                pt="xs"
                //id={tabs?.id}
              >
                <Box mb="xl" pt="lg">
                  <Title color="primary.4" order={3} py="xl">
                    {tabs?.title}
                  </Title>
                  <Text color="primary.4">
                    <Markdown text={tabs?.description} />
                  </Text>
                </Box>
              </Tabs.Panel>
            ))}
          </Tabs>
        </Grid.Col>
      </Layout>
    </>
  );
}
