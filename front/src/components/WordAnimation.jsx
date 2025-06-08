import { Text } from '@mantine/core';
import { useState, useEffect } from 'react';

export default function WordAnimation({ content }) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  useEffect(() => {
    if (content?.length) {
      const interval = setInterval(() => {
        setCurrentWordIndex((prevIndex) => (prevIndex + 1) % content?.length);
      }, 2000);

      return () => clearInterval(interval);
    }
  }, [content?.length, currentWordIndex]);

  return (
    <Text component="strong" fw="400" fz="28px">
      {content[currentWordIndex]?.title}
    </Text>
  );
}
