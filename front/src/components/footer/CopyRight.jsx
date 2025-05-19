import { Center, Container, Text } from '@mantine/core';
import React from 'react';
//import { pages } from 'public/assets/contentJson';

export default function CopyRight({ copy_right }) {
  return (
    <Container size="1344px" h="80px">
      <Center h={'100%'}>
        <Text
          ta="center"
          fz="sm"
          color="white"
          dangerouslySetInnerHTML={{ __html: copy_right }}
        />
      </Center>
    </Container>
  );
}
