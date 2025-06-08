import Providers from '@/pages/providers';
import '@/styles/globals.scss';
import Layout from '@/components/BaseLayout';
// import { Center, Loader } from '@mantine/core';
// import dynamic from 'next/dynamic';
import '@/styles/nprogress.css';
import NProgress from 'nprogress';
import Router from 'next/router';
import { Buffer } from 'buffer';

if (typeof window !== 'undefined') {
  window.Buffer = Buffer;
}
export default function App(props) {
  const { Component, pageProps } = props;
  Router.events.on('routeChangeStart', () => {
    NProgress.start();
  });
  Router.events.on('routeChangeComplete', () => NProgress.done());
  Router.events.on('routeChangeError', () => NProgress.done());
  NProgress.configure({ showSpinner: false });
  // console.log('APP PROPS', pageProps);
  return (
    <Providers>
      <Layout config={pageProps?.config} slug={pageProps?.pageData?.slug}>
        <Component {...pageProps} />

        {/* {Object.keys(pageProps).length !== 0 ? (
          <Component {...pageProps} />
        ) : (
          <Center mt="200px">
            <Loader variant="bars" />
          </Center>
        )}{' '} */}
      </Layout>
    </Providers>
  );
}
