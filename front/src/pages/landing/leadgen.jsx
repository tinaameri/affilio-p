import Head from 'next/head';
import React, { useEffect } from 'react';

const PageWithScript = () => {
  useEffect(() => {
    const script = document.createElement('script');
    script.src =
      'https://cdn.landin.ir/connection_scripts/61622c4b-6ef8-45f3-b2c0-03e4eadec3c4/4360099a-be0d-427a-9ca8-c6dd580e4082.js';
    script.type = 'text/javascript';
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <>
      <Head>
        {' '}
        <meta charset="UTF-8" />
        <meta property="og:title" content="پلتفرم همکاری در فروش افیلیو" />
        <meta
          property="og:description"
          content="افیلیو، پلتفرم همکاری در فروش دیجی‌کالا، به شما امکان می‌دهد با تبلیغ محصولات متنوع درآمدزایی کنید. با ابزارهای حرفه‌ای، داده‌های دقیق و پشتیبانی دائمی، کمپین‌های موفق و شفاف بسازید!"
        />
        <meta property="og:image" content="https://instagram.com/affilio.io" />
      </Head>
      <div>
        <h1>صفحه با اسکریپت</h1>
      </div>
    </>
  );
};

export default PageWithScript;
