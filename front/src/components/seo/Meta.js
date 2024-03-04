import { IMAGES_BASE_UR } from '@/api/clinet';

export function MetaSocial({ seo }) {
  const twitterData =
    seo?.metaSocial?.find((item) => item?.socialNetwork === 'Twitter') || {};
  const facebookData =
    seo?.metaSocial?.find((item) => item?.socialNetwork === 'Facebook') || {};
  const instagramData =
    seo?.metaSocial?.find((item) => item?.socialNetwork === 'Instagram') || {};
  const linkedinData =
    seo?.metaSocial?.find((item) => item?.socialNetwork === 'Linkedin') || {};
  const additionalMetaTags = [
    {
      name: 'viewport',
      content: 'width=device-width, initial-scale=1',
    },
    {
      name: 'keywords',
      content: seo?.keywords,
    },
  ];
  if (instagramData?.title) {
    additionalMetaTags.push(
      {
        name: 'instagram:title',
        content: instagramData?.title,
      },
      {
        name: 'instagram:description',
        content: instagramData?.description,
      },
      {
        name: 'instagram:image',
        content: `${IMAGES_BASE_UR}${instagramData?.image?.data?.attributes?.url}`,
      },
    );
  }
  if (linkedinData?.title) {
    additionalMetaTags.push(
      {
        name: 'linkedin:title',
        content: linkedinData?.title,
      },
      {
        name: 'linkedin:description',
        content: linkedinData?.description,
      },
      {
        name: 'linkedin:image',
        content: `${IMAGES_BASE_UR}${linkedinData?.image?.data?.attributes?.url}`,
      },
    );
  }
  if (facebookData?.title) {
    additionalMetaTags.push(
      {
        name: 'facebook:title',
        content: facebookData.title,
      },
      {
        name: 'facebook:description',
        content: facebookData.description,
      },
      {
        name: 'facebook:image',
        content: `${IMAGES_BASE_UR}${facebookData?.image?.data?.attributes?.url}`,
      },
    );
  }
  if (twitterData?.title) {
    additionalMetaTags.push(
      {
        name: 'twitter:title',
        content: twitterData?.title,
      },
      {
        name: 'twitter:description',
        content: twitterData?.description,
      },
      {
        name: 'twitter:image',
        content: `${IMAGES_BASE_UR}${twitterData?.image?.data?.attributes?.url}`,
      },
    );
  }
  return additionalMetaTags;
}
export function SameAsSocialLink({ config }) {
  const socialLinks = config?.social_media;
  const generateSameAsLinks = (socialLinks) => {
    return socialLinks?.filter((item) => item?.link).map((link) => link?.link);
  };
  const sameAsLinks = generateSameAsLinks(socialLinks);
  return sameAsLinks;
}

export function getTypeOfImage(type) {
  switch (type) {
    case 'png':
      return 'image/png';
    case 'jpg':
      return 'image/jpg';
    case 'jpeg':
      return 'image/jpeg';
    case 'svg':
      return 'image/svg+xml';
    case 'gif':
      return 'image/gif';
    default:
      return null;
  }
}
