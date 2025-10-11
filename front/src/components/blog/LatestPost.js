import Layout from '@/components/LayoutComponent';
import { Grid, Title } from '@mantine/core';
import BlogCard from './BlogCard';
import { useMediaQuery } from '@mantine/hooks';
import { pages } from 'public/assets/contentJson';
import Bubble from '@/components/blog/Bubble';
const BlogCardItem = ({
  post,
  latestImg,
  latestTxt,
  imgHeight,
  imgWidth,
  orderImg,
  imgAlign,
  dateDisplay,
  imgHeightLoader,
  marginLeftImg,
  marginRightImg,
  mb,
}) => (
  <BlogCard
    title={post?.title}
    slug={post?.english_slug ? post?.english_slug : post?.title}
    date={post?.date}
    img={post?.featuredImage?.data?.attributes?.url}
    categories={post?.categories?.data?.[0]?.attributes?.title || []}
    categorySlug={post?.categories?.data?.[0]?.attributes?.slug || 'post'}
    latestTxt={latestTxt}
    latestImg={latestImg}
    imgHeight={imgHeight}
    //imgRadius={imgRadius ?? '24px'}
    imgWidth={imgWidth}
    orderImg={orderImg}
    imgAlign={imgAlign}
    dateDisplay={dateDisplay}
    imgHeightLoader={imgHeightLoader}
    marginLeftImg={marginLeftImg}
    marginRightImg={marginRightImg}
    contentHeight="100px"
    mb={mb}
  />
);

export default function LatestPost({ posts }) {
  const smallerMidScreen = useMediaQuery('(max-width: 64em)');
  const latestPosts = pages.blog.latest_post;
  const latest_post_bg = pages?.blur_left;
  return (
    <Layout
      Layout
      display={smallerMidScreen && 'none'}
      bgFluid={latest_post_bg}
      fluid
    >
      <Grid.Col xs={12} sm={12} md={6} lg={7} xl={7} mt="xl">
        {posts?.slice(0, 1)?.map((post) => (
          <BlogCardItem
            key={post?.attributes?.slug}
            post={post.attributes}
            imgHeight={400}
            imgWidth={520}
            latestTxt={12}
            imgHeightLoader="390px"
            marginRightImg="auto"
          />
        ))}
      </Grid.Col>
      <Grid.Col xs={12} sm={12} md={6} lg={5} xl={5} mt="70px">
        <Title ta="left" order={3} mb="37px">
          {latestPosts}
        </Title>

        {posts?.slice(1, 4)?.map((post) => (
          <BlogCardItem
            post={post.attributes}
            key={post?.attributes?.slug}
            latestImg={5}
            latestTxt={7}
            imgHeight={110}
            //imgRadius='16px'
            imgWidth={139}
            orderImg={0}
            imgAlign="right"
            imgHeightLoader="90px"
            marginLeftImg="auto"
            marginRightImg="0"
            mb="md"
          />
        ))}
      </Grid.Col>
      <Bubble />
    </Layout>
  );
}
