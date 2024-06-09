// import Search from '@/components/blog/Search'
import Layout from '@/components/LayoutComponent';
import Search from '@/components/blog/Search';
import { Grid, Title, Text, Container } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import { pages } from 'public/assets/contentJson';

export default function TopHeader({
  heading_title,
  heading_description,
  input_placeholder,
  button,
}) {
  const smallerXsScreen = useMediaQuery('(max-width: 22.5em)');
  const smallerLgScreen = useMediaQuery('(max-width: 75em)');
  const header_bg = pages?.header_blog;
  return (
    <>
      <Container fluid bg={header_bg} pb={smallerLgScreen ? '30px' : '80px'}>
        <Layout
          mt={smallerXsScreen ? '66px' : smallerLgScreen ? '80px' : '70px'}
          pt={smallerLgScreen ? '40px' : '60px'}
        >
          <Grid.Col xs={12} ta="center">
            <Title order={1} className="icon-bottom" color="primary.4">
              {heading_title}
            </Title>
          </Grid.Col>
          <Grid.Col
            xs={12}
            sm={12}
            md={12}
            lg={9}
            mx="auto"
            ta="center"
            mt="xl"
          >
            <Text
              component="p"
              color="primary.3"
              my={smallerLgScreen ? 'xs' : 'xl'}
            >
              {heading_description}
            </Text>
          </Grid.Col>
        </Layout>
        <Search button={button} input_placeholder={input_placeholder} />
      </Container>
    </>
  );
}
