import { Box, Container, Text, Flex, List } from '@mantine/core';

import { useMediaQuery } from '@mantine/hooks';
import Social from '../Social';
import CopyRight from './CopyRight';
import Link from 'next/link';

export default function BottomFooter({ copy_right, social, links }) {
  const smallerLgScreen = useMediaQuery('(max-width: 75em)');
  //const largerXlgScreen = useMediaQuery('(min-width: 88em)');
  const policy_links = links?.filter((item) => item.title === 'سیاست‌های سایت');
  return (
    <Container
      fluid
      bg="radial-gradient(50% 50% at 50% 50%, #173466 0%, #11264B 100%)"
      mih="90px"
    >
      <Box>
        {/* <Box pb={smallerLgScreen ? '0' : '16px'}> */}
        <Container
          size={'1344px'}
          pos="relative"
          sx={{ zIndex: '999', borderRadius: '12px' }}
          bg="#2b436d"
        >
          <Flex
            direction={{ xs: 'column', md: 'row-reverse' }}
            align="center"
            justify={'space-between'}
            //order={smallerLgScreen && 1}
            py={smallerLgScreen ? 'xl' : '20px'}
          >
            <Social social={social} position="footer" />
            {policy_links?.map((item, index) => (
              <List
                className={'flex-justify-start'}
                key={index}
                listStyleType="none"
                size="sm"
                mt={{ xs: 'sm', md: '0' }}
              >
                {item?.links?.map((subItem, idx) => (
                  <List.Item
                    key={idx}
                    mx="xl"
                    //onClick={() => handleRouteClick(subItem?.value)}
                  >
                    {subItem?.link && subItem?.type !== 'disable' && (
                      <Link prefetch={false} href={subItem?.link}>
                        <a
                          target={subItem.newPage ? '_blank' : '_self'}
                          // onClick={(e) => handleDeactive(e, subItem?.type)}
                        >
                          <Text
                            component="span"
                            color="gray.2"
                            fz="md"
                            fw="800"
                            sx={(theme) => ({
                              '&:hover': {
                                color: theme.colors.secondary[0],
                              },
                            })}
                          >
                            {subItem?.title}
                          </Text>
                        </a>
                      </Link>
                    )}
                    {(subItem?.link === null ||
                      subItem?.type === 'disable') && (
                      <Text component="span" color="gray.2" fz="md" fw="800">
                        {subItem?.title}
                      </Text>
                    )}
                  </List.Item>
                ))}
              </List>
            ))}
          </Flex>
        </Container>
        <CopyRight copy_right={copy_right} />
      </Box>
    </Container>
  );
}
