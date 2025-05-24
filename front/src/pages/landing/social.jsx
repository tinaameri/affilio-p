import Head from 'next/head';
import Script from 'next/script';
import React from 'react';

const PageWithScript = () => {
  return (
    <>
      <Head>
        <meta charset="UTF-8" />
        <meta property="og:title" content="کسب درآمد در شبکه ناشران افیلیو" />
        <meta
          property="og:description"
          content="با افیلیو از شبکه‌های اجتماعی خود درآمدزایی کن! همکاری در فروش با بهترین فروشگاه‌ها همچون دیجی‌کالا. ثبت‌نام سریع، پورسانت جذاب، پنل حرفه‌ای. همین حالا شروع کن!"
        />
        <meta
          property="og:image"
          content="https://cdn.landin.ir/default/favicon.png"
        />
      </Head>
      <div>
        <h1>صفحه با اسکریپت</h1>
      </div>
      <Script
        src="https://cdn.landin.ir/connection_scripts/61622c4b-6ef8-45f3-b2c0-03e4eadec3c4/c6fd8a97-7599-4a1e-abd0-4bffa8446c0b.js"
        strategy="afterInteractive"
      />
    </>
  );
};

export default PageWithScript;
