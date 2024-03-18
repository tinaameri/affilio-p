import { IMAGES_BASE_UR } from '@/api/clinet';
import { List, Box, Center } from '@mantine/core';
import React from 'react';
import { useMediaQuery } from '@mantine/hooks';

export default function Social({ social, position }) {
  const smallerLgScreen = useMediaQuery('(max-width: 75em)');

  return (
    <List
      listStyleType="none"
      display="flex"
      mt="3px"
      sx={{
        justifyContent: `${position === 'footer' ? 'center' : 'flex-start'}`,
        order: `${smallerLgScreen && '-1'}`,
      }}
    >
      {social?.map((item, i) => (
        <List.Item mr="xl" key={i} className="social-item cursor-pointer">
          <Center
            h="32px"
            w="32px"
            sx={{
              border: `1px solid ${item?.color}`,
              borderRadius: '10px',
              '&:hover': {
                backgroundColor: item?.color,
              },
            }}
          >
            <Box
              h="18px"
              className="cover-center "
              w="18px"
              bg={`url(${IMAGES_BASE_UR}${item?.icon?.data?.attributes?.url})`}
              sx={{
                '&:hover': {
                  background: `url(${IMAGES_BASE_UR}${item?.icon_hover?.data?.attributes?.url}) center no-repeat`,
                  backgroundSize: '100%',
                },
              }}
            >
              <a
                href={item?.link}
                target="_blank"
                aria-label={item?.social_title}
              ></a>
            </Box>
          </Center>
        </List.Item>
      ))}
    </List>
  );
}
