import { IMAGES_BASE_UR } from '@/api/clinet';
import { Box, BackgroundImage, AspectRatio } from '@mantine/core';
import Link from 'next/link';

export default function TopBanner({ content, headerHeight }) {
  const image = content?.image?.data?.attributes;
  if (!image?.url || !image?.height) {
    return null;
  }

  const ratio = image.width / image.height;

  const bannerImage = (
    <AspectRatio ratio={ratio}>
      <BackgroundImage
        src={`${IMAGES_BASE_UR}${image.url}`}
        bgr="no-repeat"
        bgp="top"
        bgsz="cover"
      />
    </AspectRatio>
  );

  return (
    <Box
      w="100%"
      id="top-banner"
      position="relative"
      sx={{ cursor: 'pointer', height: headerHeight }}
    >
      {content?.link && content.link !== '' ? (
        <>
          <Link
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              zIndex: '1000',
              
            }}
            href={content.link}
            target="_blank"
            rel="noopener noreferrer"
          ></Link>
          {bannerImage}
        </>
      ) : (
        bannerImage
      )}
    </Box>
  );
}
