import Link from 'next/link';
import Image from 'next/image';
import { Box, Skeleton } from '@mantine/core';
import { IMAGES_BASE_UR } from '@/api/clinet';
import { useMediaQuery } from '@mantine/hooks';

export default function Logo({ position, logo }) {
  const largerMidScreen = useMediaQuery('(min-width: 64em)');

  return (
    <>
      <Box
        className="flex-align-center"
        sx={{ order: !largerMidScreen && 1, height: '48px' }}
      >
        <Link prefetch={false} href="/" as="/">
          <a
            className="cursor-pointer flex-align-center"
            aria-label={logo?.footer?.data?.attributes?.alternativeText}
          >
            {(position === 'footer' && !logo?.footer?.data?.attributes?.url) ||
            (position === 'header' && !logo?.header?.data?.attributes?.url) ? (
              <Skeleton height={48} width={130} />
            ) : (
              <Image
                src={
                  position === 'footer'
                    ? `${IMAGES_BASE_UR}${logo?.footer?.data?.attributes?.url}`
                    : `${IMAGES_BASE_UR}${logo?.header?.data?.attributes?.url}`
                }
                alt={logo?.header?.data?.attributes?.alternativeText}
                fit="contain"
                width={130}
                height={48}
              />
            )}
          </a>
        </Link>
      </Box>
    </>
  );
}
