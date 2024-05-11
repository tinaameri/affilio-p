import { REVALIDATE_RATE } from '@/api/clinet';
import { getConfig } from '@/api/query/shared';
import { Image } from '@mantine/core';
import { useRouter } from 'next/router';
import React, { useEffect } from 'react';

export async function getStaticProps() {
  const response = await getConfig();
  return {
    props: {
      config: response?.config?.data?.attributes,
    },
    revalidate: REVALIDATE_RATE,
  };
}
export default function Custom404() {
  const router = useRouter();
  useEffect(() => {
    const backToHome = setTimeout(() => {
      router.push('/');
    }, 1500);

    return () => {
      clearTimeout(backToHome);
    };
  }, []);

  return (
    <Image
      mt="70px"
      maw={600}
      fit="cover"
      mx="auto"
      src="/assets/images/404.svg"
      alt="404 not found"
    />
  );
}
