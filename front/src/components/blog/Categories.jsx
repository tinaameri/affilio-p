import { List, Flex, Loader, Box } from '@mantine/core';
import Link from 'next/link';
import { useState } from 'react';
// import { content } from '/public/assets/contentJson';
//import { useRouter } from 'next/router';
//import { createStyles } from '@mantine/core';

// const useStyles = createStyles((theme) => ({
//   tag: {
//     padding: '8px 16px',
//     borderRadius: '20px',
//     textDecoration: 'none',
//     border: `1px solid ${theme.colors.gray[3]}`,
//     color: theme.colors.gray[7],
//     '&:hover': {
//       backgroundColor: theme.colors.primary[0],
//       color: 'white',
//     },
//   },
//   active: {
//     backgroundColor: theme.colors.primary[0],
//     color: 'white',
//   },
// }));

export default function Categories({
  categories,
  categoriesTab,
  currentCategory,
}) {
  // const allPosts = content.blog.categories;
  //const { classes, cx } = useStyles();
  const uniqueCategories = new Set();
  const [categoryLoader, setcategoryLoader] = useState(false);
  //const router = useRouter();
  const toggleLoading = () => {
    setcategoryLoader(true);
    setTimeout(() => {
      setcategoryLoader(false);
    }, 2000);
  };
  return (
    categories && (
      <Box display={categoriesTab}>
        <Flex align="center" justify="center" direction="column">
          <List
            listStyleType="none"
            display="flex"
            sx={{
              flexWrap: 'wrap',
              minHeight: '110px',
              justifyContent: 'flex-start',
              alignItems: 'center',
            }}
          >
            <List.Item mx="2px" mt="10px!important">
              <button
                // loading={loadingStates[index]}
                // onClick={() => toggleLoader(index)}
                onClick={() => toggleLoading()}
                className={`${
                  currentCategory
                    ? 'simple-button-outline'
                    : 'simple-button-secondary'
                } simple-button`}
              >
                <Link
                  href={`/blog/`}
                  // className={cx(classes.tag, {
                  //   [classes.active]: '/blog/' === router.asPath,
                  // })}
                >
                  همه
                </Link>
              </button>
            </List.Item>

            {categories?.map((category) => {
              if (!uniqueCategories.has(category?.attributes?.slug)) {
                uniqueCategories.add(category?.attributes?.slug);
                return (
                  <List.Item
                    key={category?.attributes?.slug}
                    mx="2px"
                    mt="10px!important"
                  >
                    <button
                      // loading={loadingStates[index]}
                      // onClick={() => toggleLoader(index)}
                      onClick={() => toggleLoading()}
                      className={`${
                        currentCategory === category?.attributes?.slug
                          ? 'simple-button-secondary'
                          : 'simple-button-outline'
                      } simple-button`}
                    >
                      <Link
                        href={`/blog/category/${category?.attributes?.slug}/page/1`}
                        aria-label={category?.attributes?.title}
                      >
                        {category?.attributes?.title}
                      </Link>
                    </button>
                  </List.Item>
                );
              }
              return null;
            })}
          </List>
          <Box h="20px">{categoryLoader && <Loader mr="sm" size="xs" />}</Box>
        </Flex>
      </Box>
    )
  );
}
