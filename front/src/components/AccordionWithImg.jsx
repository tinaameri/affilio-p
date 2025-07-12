import Accordion from '@/components/Accordion';
import Heading from '@/components/Heading';
import Layout from '@/components/LayoutComponent';
import { Grid, Box, AspectRatio } from '@mantine/core';
import Image from 'next/image';
export default function AccordionWithImg({
  img,
  titleColor,
  descColor,
  bgColor,
  alt,
  content,
  title,
  description,
}) {
  return (
    <Box bg={bgColor} pb="130px">
      <Heading color="primary.1" title={title} description={description} />
      <Layout>
        <Grid.Col
          xs={12}
          sm={12}
          md={12}
          lg={6}
          orderXs={1}
          orderSm={1}
          orderMd={1}
          orderLg={0}
          orderXl={0}
        >
          <Accordion
            content={content}
            descColor={descColor}
            titleColor={titleColor}
          />
        </Grid.Col>
        <Grid.Col xs={12} sm={12} md={12} lg={6} ta="center">
          <AspectRatio ratio={3 / 2}>
            <Image src={img} alt={alt} fill style={{ objectFit: 'contain' }} />
          </AspectRatio>
        </Grid.Col>
      </Layout>
    </Box>
  );
}
