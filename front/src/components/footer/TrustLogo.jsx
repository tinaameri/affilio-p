import { Flex, Center } from '@mantine/core';
import React from 'react';

export default function TrustLogo({ items }) {
  return (
    <Flex
      direction={{ xs: 'row', md: 'column' }}
      mt={{ xs: '50px', md: '0' }}
      justify={'center'}
      align={'flex-start'}
      w={'100%'}
      wrap="wrap"
      h="unset"
    >
      {items?.map((logo, idx) => (
        <Center
          key={idx}
          bg="white"
          w="83px"
          h="64px"
          className="trust-logo"
          mr="10px"
          mb="sm"
          dangerouslySetInnerHTML={{ __html: logo?.html }}
        ></Center>
      ))}
    </Flex>
  );
}
