import { Accordion, Box, Grid, Title } from '@mantine/core';
import Markdown from '../Markdown';
import classes from '@/components/accordion/Accordion.module.scss';
import Layout from '../LayoutComponent';
export default function AccordionComponent({
  content,
  onAccordionItemClick,
  type,
  heading_title,
}) {
  return (
    <>
      <Layout>
        <Grid.Col>
          {heading_title && (
            <Box py="xl" my="xl">
              <Title order={3} color="primary.4">
                {heading_title}:
              </Title>
            </Box>
          )}
          <Accordion
            defaultValue={content[0]?.title}
            classNames={{
              item: classes.item,
              content: classes.content,
              panel: classes.panel,
              chevron: classes.chevron,
              label: classes.label,
              grayBg: classes.grayBg,
            }}
          >
            {content?.slice(0, 1).map((item, index) => (
              <Accordion.Item
                key={index}
                value={item?.title}
                className={type !== 'accordionWithImage' && classes.grayBg}
              >
                {type === 'accordionWithImage' ? (
                  <Accordion.Control onClick={() => onAccordionItemClick(item)}>
                    {item?.title}
                  </Accordion.Control>
                ) : (
                  <Accordion.Control>{item?.title}</Accordion.Control>
                )}
                <Accordion.Panel>
                  <Markdown text={item?.description} />
                </Accordion.Panel>
              </Accordion.Item>
            ))}
            {content?.slice(1).map((item, index) => (
              <Accordion.Item key={index} value={item?.title}>
                {type === 'accordionWithImage' ? (
                  <Accordion.Control onClick={() => onAccordionItemClick(item)}>
                    {item?.title}
                  </Accordion.Control>
                ) : (
                  <Accordion.Control>{item?.title}</Accordion.Control>
                )}
                <Accordion.Panel>
                  <Markdown text={item?.description} />
                </Accordion.Panel>
              </Accordion.Item>
            ))}
          </Accordion>
        </Grid.Col>
      </Layout>
    </>
  );
}
