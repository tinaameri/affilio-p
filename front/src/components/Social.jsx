import { IMAGES_BASE_UR } from '@/api/clinet';
import { List, Center } from '@mantine/core';
import React from 'react';
//import { useMediaQuery } from '@mantine/hooks';

export default function Social({ social, position }) {
  //const smallerLgScreen = useMediaQuery('(max-width: 75em)');

  return (
    <List
      listStyleType="none"
      display="flex"
      //mt="3px"
      sx={{
        justifyContent: `${position === 'footer' ? 'center' : 'flex-start'}`,
        //order: `${smallerLgScreen && '-1'}`,
      }}
    >
      {social?.map((item, i) => (
        <List.Item
          mx={{ xs: 'sm', xl: 'xl' }}
          key={i}
          className="social-item cursor-pointer"
        >
          <Center
            h={position === 'footer' ? '32px' : '40px'}
            w={position === 'footer' ? '32px' : '40px'}
            className="social-icon"
            bg={`url(${IMAGES_BASE_UR}${item?.icon?.data?.attributes?.url})`}
            sx={{
              border: `1px solid ${item?.color}`,
              '&:hover': {
                background: `url(${IMAGES_BASE_UR}${item?.icon_hover?.data?.attributes?.url}) ${item?.color}`,
              },
            }}
          >
            <a
              href={item?.link}
              target="_blank"
              aria-label={item?.social_title}
            ></a>
          </Center>
        </List.Item>
      ))}
    </List>
  );
}
