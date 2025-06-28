import React from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { Flex } from '@mantine/core';

const LoadingScreen = () => {
  return (
    <Flex bg="white" h="100vh" justify="center" align="center">
      <DotLottieReact
        autoplay
        loop
        src="/assets/animations/Logo animation.lottie"
        style={{ height: '300px', width: '300px' }}
      ></DotLottieReact>
    </Flex>
  );
};
export default LoadingScreen;
