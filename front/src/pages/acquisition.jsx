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
        <h1>کسب درآمد نامحدود با همکاری در فروش دیجی‌کالا</h1>
      </div>
      <Script
        src="https://cdn.landin.ir/connection_scripts/61622c4b-6ef8-45f3-b2c0-03e4eadec3c4/90616418-aabb-4399-9921-1372416e09c1.js"
        strategy="afterInteractive"
      />
    </>
  );
};

export default PageWithScript;
