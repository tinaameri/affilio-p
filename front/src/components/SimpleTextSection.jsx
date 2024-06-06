import { Grid } from '@mantine/core';
import Layout from '@/components/LayoutComponent';
import Markdown from '@/components/Markdown';

export default function SimpleTextSection({ body }) {
  return (
    <>
      <Layout>
        <Grid.Col>
          <article className="article-terms">
            <Markdown text={body} />
          </article>
        </Grid.Col>
      </Layout>
    </>
  );
}
