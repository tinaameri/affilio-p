import { useState, useEffect } from 'react';
import Link from 'next/link';
//import Image from 'next/image';
// import { ModalWithReducer } from "@/context/ModalProvider";
// import { LinksRightMenu } from '@/components/NavbarItem'
import {
  Container,
  createStyles,
  Header,
  Group,
  //Button,
  Text,
  Box,
  Burger,
  Drawer,
  // Collapse,
  ScrollArea,
  rem,
  // BackgroundImage,
  Accordion,
  Image,
  Flex,
  Skeleton,
} from '@mantine/core';
import { useDisclosure, useMediaQuery } from '@mantine/hooks';

//import NavbarItem from '@/components/NavbarItem';
import NavItem from './NavItem';
import Logo from '@/components/Logo';
//import { content } from 'public/assets/contentJson';
import { BASE_URL, IMAGES_BASE_UR } from '@/api/clinet';
import TopBanner from '@/components/TopBanner';
import DropDownButton from '@/components/button/DropDownButton';
import { useRouter } from 'next/router';
const useStyles = createStyles((theme) => ({
  //  wrapperHeader : {

  //   background: 'url(/assets/images/smartech/bg-blue-menu.png),linear-gradient(90deg, #112751 44.8%, #193871 99.74%)!important',

  // },
  // headerBlur: {
  //   position: 'relative',
  //   width: '100%',
  //   height: '100%',
  //   '&::before': {
  //     content: '""',
  //     position: 'absolute',
  //     top: 0,
  //     left: 0,
  //     right: 0,
  //     bottom: 0,
  //     // filter: 'blur(12px)',
  //     zIndex: -1,
  //     background: 'rgba(255, 255, 255, 0.80)',
  //     boxShadow: '0px 4px 24px 0px rgba(0, 0, 0, 0.08)',
  //     backdropFilter: 'blur(12px)'

  //   }
  // },
  item: {
    fontWeight: 700,
    fontSize: theme.fontSizes.sm,
    borderTop: `1px solid ${theme.colors.gray[3]}`,
    borderBottom: 'unset',
  },
  label: {
    fontWeight: 700,
    fontSize: theme.fontSizes.sm,
  },
  content: {
    cursor: 'pointer',
  },
  link: {
    display: 'flex',
    alignItems: 'center',
    fontWeight: 700,
    cursor: 'pointer',
    paddingLeft: theme.spacing.lg,

    textDecoration: 'none',
    fontSize: theme.fontSizes.sm,
    height: '50px',
    borderTop: `1px solid ${theme.colors.gray[3]}`,
    '&:hover': {
      background: '#F6FFF2',
    },
    [theme.fn.smallerThan('sm')]: {
      height: rem(42),
      display: 'flex',
      alignItems: 'center',
      width: '100%',
    },
  },

  subLink: {
    width: '100%',
    fontWeight: 700,

    padding: `${theme.spacing.xs} ${theme.spacing.xs}`,
    borderRadius: theme.radius.lg,
    border: '1px solid rgba(188, 201, 226, 0.60)',
    ...theme.fn.hover({
      backgroundColor:
        theme.colorScheme === 'dark' ? theme.colors.dark[7] : '#F6FFF2',
    }),

    '&:active': theme.activeStyles,
  },

  dropdownFooter: {
    backgroundColor:
      theme.colorScheme === 'dark'
        ? theme.colors.dark[7]
        : theme.colors.gray[0],
    margin: `calc(${theme.spacing.md} * -1)`,
    marginTop: theme.spacing.sm,
    padding: `${theme.spacing.md} calc(${theme.spacing.md} * 2)`,
    paddingBottom: theme.spacing.xl,
    borderTop: `${rem(1)} solid ${
      theme.colorScheme === 'dark' ? theme.colors.dark[5] : theme.colors.gray[1]
    }`,
  },

  hiddenMobile: {
    [theme.fn.smallerThan('lg')]: {
      display: 'none!important',
    },
  },

  hiddenDesktop: {
    [theme.fn.largerThan('lg')]: {
      display: 'none!important',
    },
  },
  image: {
    objectFit: 'cover',
    borderRadius: '8px',
  },
  mobileCard: {
    '&:hover': {
      background: '#F6FFF2',
    },
  },
  // Styles for preventing layout shift
  navigationSkeleton: {
    display: 'flex',
    gap: '20px',
    alignItems: 'center',
    height: '100%',
    minWidth: '400px', // حداقل عرض برای جلوگیری از layout shift
  },
  navigationContainer: {
    minHeight: '50px', // حداقل ارتفاع ثابت
    display: 'flex',
    alignItems: 'center',
  },
  logoContainer: {
    minWidth: '120px', // حداقل عرض برای logo
    display: 'flex',
    alignItems: 'center',
    [theme.fn.smallerThan('lg')]: {
      order: 1,
    },
  },
  buttonContainer: {
    minWidth: '100px', // حداقل عرض برای button
    display: 'flex',
    justifyContent: 'flex-end',
    marginRight: '10px',
  },
}));

export default function GeneralHeader({
  links,
  logo,
  slug,
  button,
  top_banner,
  topBannerHeight,
}) {
  //?change style menu after scroll */
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // تنظیم loading state بر اساس وجود links
  useEffect(() => {
    if (links !== undefined) {
      setIsLoading(false);
    }
  }, [links]);
  //const button = content.header?.button[0]
  // const { modalOpenState, dispatch } = useContext(ModalWithReducer);
  // const [collapseStates,setCollapseStates]=useState('false')
  const [drawerOpened, { toggle: toggleDrawer, close: closeDrawer }] =
    useDisclosure(false);
  // const [linksOpened, { toggle: toggleLinks }] = useDisclosure(false);

  const { classes, theme } = useStyles();
  //const largerScreen = useMediaQuery('(min-width:75em)');
  const smallerXsScreen = useMediaQuery('(max-width: 22.5em)');
  //const smallerLgScreen = useMediaQuery('(max-width: 75em)');

  // const openDemoRequest = () => {
  //   closeDrawer();
  //   dispatch({ type: "DEMO" });

  // }
  const handleClose = () => {
    closeDrawer();
  };
  const router = useRouter();
  const pathname = router.asPath;

  return (
    <>
      {/* <Header sx={{ border: '0', zIndex: '100' }} bg='transparent' height={smallerXsScreen ? '66px' : smallerLgScreen ? '80px' : '86px'} pos="fixed" > */}
      <Header
        sx={{
          border: '0',
          zIndex: '1000',
        }}
        bg="transparent"
        height={!top_banner && smallerXsScreen ? '66px' : '85px'}
        pos="fixed"
      >
        {top_banner && BASE_URL + pathname !== top_banner.link && (
          <>
            <TopBanner content={top_banner} header={topBannerHeight} />
          </>
        )}

        <Box
          px="md"
          className={isScrolled ? 'headerBlur' : 'wrapperHeader'}
          h="100%"
          sx={{
            // جلوگیری از layout shift
            minHeight: !top_banner && smallerXsScreen ? '66px' : '85px',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <Container size="1344px" w="100%" h="100%" p="0">
            <Group
              position="apart"
              sx={{
                flexWrap: 'nowrap',
                justifyContent: 'space-between',
                height: '100%',
                width: '100%',
              }}
            >
              <Burger
                opened={drawerOpened}
                onClick={toggleDrawer}
                className={classes.hiddenDesktop}
              />
              <Box
                sx={{
                  height: '100%',
                  width: '100%',
                  justifyContent: 'flex-end',
                }}
                className="flex-align-center"
              >
                <Box className={classes.logoContainer}>
                  <Logo position="header" logo={logo} />
                </Box>
                <Group
                  sx={{
                    height: '100%',
                    width: '100%',
                    flex: '1',
                    flexGrow: 1,
                    marginLeft: '50px',
                    minWidth: '980px', // حداقل عرض ثابت
                    //backgroundColor: 'red',
                    '@media (max-width: 90em)': {
                      minWidth: '980px',
                    },
                    '@media (max-width: 85em)': {
                      minWidth: '900px',
                    },
                    '@media (max-width: 83em)': {
                      minWidth: '800px',
                    },
                    '@media (max-width: 80em)': {
                      minWidth: '670px',
                    },
                  }}
                  spacing={10}
                  className={classes.hiddenMobile}
                >
                  {/* نمایش skeleton در صورت عدم وجود links */}
                  {!isLoading && links?.length ? (
                    <NavItem links={links} slug={slug} />
                  ) : isLoading ? (
                    <div className={classes.navigationSkeleton}>
                      <Skeleton height={20} width={80} />
                      <Skeleton height={20} width={90} />
                      <Skeleton height={20} width={70} />
                      <Skeleton height={20} width={85} />
                      <Skeleton height={20} width={75} />
                    </div>
                  ) : null}
                </Group>
                <Box className={classes.buttonContainer}>
                  {button ? (
                    <Group
                      mr={{ xs: 'lg', lg: '0' }}
                      className={`dropDownMenu`}
                    >
                      <DropDownButton button={button} />
                    </Group>
                  ) : (
                    <Skeleton height={36} width={100} />
                  )}
                </Box>
              </Box>
            </Group>
          </Container>
        </Box>
      </Header>
      {links?.length ? (
        <Drawer
          opened={drawerOpened}
          onClose={closeDrawer}
          size="100%"
          padding="md"
          className={classes.hiddenDesktop}
          zIndex={1000000}
        >
          <ScrollArea dir="rtl" h={`calc(100vh - ${rem(60)})`} mx="-md">
            {/* <Link prefetch={false} href="/">
              <a className={classes.link} onClick={handleClose}>
                صفحه اصلی
              </a>
            </Link> */}

            {links?.map((menuItem, idx) => (
              <>
                {menuItem?.sub_links?.length ? (
                  <Accordion
                    classNames={{
                      item: classes.item,
                      content: classes.content,
                      panel: classes.panel,
                      chevron: classes.chevron,
                      label: classes.label,
                    }}
                  >
                    <Accordion.Item key={idx} value={menuItem.title}>
                      <Accordion.Control>{menuItem.title}</Accordion.Control>
                      {menuItem?.sub_links?.map((subItem, idx) => (
                        <Accordion.Panel key={idx} px="md">
                          <Link prefetch={false} href={subItem.link}>
                            <Group
                              noWrap
                              align="flex-start"
                              onClick={handleClose}
                              className="cursor-pointer"
                            >
                              <Image
                                src={`${IMAGES_BASE_UR}${subItem?.image?.data?.attributes?.url}`}
                                alt={subItem?.image?.data?.attributes?.caption}
                                width={40}
                                height={40}
                                className={classes.image}
                              />
                              <Box w="70%">
                                <Text
                                  component="strong"
                                  className="text-body3b"
                                >
                                  {subItem?.title}
                                </Text>
                                <Text
                                  component="p"
                                  color={theme.colors.dark[5]}
                                  lineClamp={2}
                                  className="text-body3r"
                                >
                                  {subItem?.description}
                                </Text>
                              </Box>
                            </Group>
                          </Link>
                        </Accordion.Panel>
                      ))}
                    </Accordion.Item>
                  </Accordion>
                ) : (
                  <Box className={classes.link} onClick={handleClose} key={idx}>
                    <Link
                      prefetch={false}
                      href={menuItem?.link || '#'}
                      aria-label={menuItem?.title}
                      className="link-section"
                      style={{ justifyContent: 'flex-start' }}
                    >
                      {menuItem.title}
                    </Link>
                  </Box>
                )}
              </>
            ))}

            <Flex
              direction="column"
              justify="center"
              align="center"
              pt="xl"
              px="md"
            >
              {button && (
                <Group className={`${classes.hiddenDesktop} dropDownMenu`}>
                  <DropDownButton button={button} />
                </Group>
              )}
            </Flex>
          </ScrollArea>
        </Drawer>
      ) : null}
    </>
  );
}
