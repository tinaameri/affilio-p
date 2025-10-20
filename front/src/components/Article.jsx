import { Box, Center, Grid, Spoiler } from '@mantine/core';
import Layout from '@/components/LayoutComponent';
import Markdown from '@/components/Markdown';
import ButtonComponent from './button/Button';
import { replaceBaseUrlsInMarkdown } from '@/utils/helpers';

export default function Article({ content, inFooter }) {
  return (
    <>
      {inFooter ? (
        content?.map((article, index) => (
          <Spoiler
            key={index}
            maxHeight={210}
            showLabel="مشاهده بیشتر"
            hideLabel="بستن"
            px="sm"
            sx={(theme) => ({
              '::before': {
                content: "''",
                height: '74px',
                position: 'absolute',
                width: '100%',
                background: '#112950cc',
                //background: `linear-gradient(180deg, hsl(216.99deg 64.6% 22.16% / 38%) 50%, #11284f)`,
                zIndex: 1,
                bottom: '42px',
              },
              color: '#fff',
              '& .mantine-rtl-Spoiler-control': {
                color: theme.colors.secondary[0],
                margin: '20px 0',
              },
            })}
          >
            <Box pb={'lg'} color={'#fff'}>
              <article className="article-post article-footer">
                {article?.body ? (
                  <Markdown text={replaceBaseUrlsInMarkdown(article?.body)} />
                ) : null}
                {article?.article_button &&
                  article?.article_button?.map((item, index) => (
                    <Box key={index}>
                      <Markdown text={replaceBaseUrlsInMarkdown(item?.body)} />
                      {article?.article_button?.item?.button && (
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
            </Box>
          </Spoiler>
        ))
      ) : (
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
      )}
    </>
  );
}
