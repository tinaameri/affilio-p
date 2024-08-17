import { Box, Center, Grid } from '@mantine/core';
import Layout from '@/components/LayoutComponent';
import Markdown from '@/components/Markdown';
import ButtonComponent from './button/Button';
import { replaceBaseUrlsInMarkdown } from '@/utils/helpers';

export default function Article({ content }) {
  return (
    <>
      <Layout>
        <Grid.Col>
          <article className="article-post">
            {content?.body ? (
              <Markdown text={replaceBaseUrlsInMarkdown(content?.body)} />
            ) : null}
            {content?.article_button &&
              content?.article_button?.map((item, index) => (
                <Box key={index}>
                  <Markdown text={item?.body} />
                  <Markdown text={replaceBaseUrlsInMarkdown(item?.body)} />
                  {content?.article_button?.item?.button && (
                    <Center>
                      <ButtonComponent
                        type={item?.button?.type}
                        href={item?.button?.link}
                        title={item?.button?.title}
                        targetBlank={item?.button?.newPage}
                      />
                    </Center>
                  )}
                </Box>
              ))}
          </article>
        </Grid.Col>
      </Layout>
    </>
  );
}
