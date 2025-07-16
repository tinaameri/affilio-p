/** @type {import('next').NextConfig} */
// const nextConfig = {
//   // basePath:'/docs',
//   // basePath: process.env.NEXT_PUBLIC_STAGE === 'true' ? process.env.NEXT_PUBLIC_BASE_URL_STAGE : '',
//   // experimental: {
//   //   publicDirectory: true,
//   //   appDir: true,
//   // },
//   //reactStrictMode: true,

// }

// module.exports = nextConfig
const nextConfig = {
  compress: true,
  experimental: {
    optimizePackageImports: ['lucide-react', 'date-fns'],
  },
  reactStrictMode: true,

  // swcMinify در Next.js 14 به صورت پیش‌فرض فعال است - حذف شد

  // تنظیمات مربوط به تصاویر - domains deprecated شده، از remotePatterns استفاده می‌کنیم
  images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: 'http',
        hostname: '127.0.0.1',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
      },
      {
        protocol: 'https',
        hostname: 'affilio.ir',
      },
      {
        protocol: 'https',
        hostname: 'static1.intrack.ir',
      },
    ],
  },
  optimizeFonts: true,  // حذف کدهای غیرضروری
  swcMinify: true,

  // فعال کردن Static Generation
  output: 'standalone', // اگر deploy میکنید
  // تنظیمات Sass (اگر SCSS استفاده می‌کنید)
  sassOptions: {
    prependData: `@import "@/styles/_mantine.scss";`,
  },
  webpack: (config, { isServer }) => {
    // ۱) ruleِ sideEffects شما (همان‌طور که هست)
    config.module.rules.push({
      test: /\.(jsx?|tsx?)$/,
      sideEffects: false,
    });

    // ۲) اضافه کردن fallback برای buffer
    config.resolve.fallback = {
      ...(config.resolve.fallback || {}),
      buffer: require.resolve('buffer/'), // ← این خط جدید
    };

    return config;
  },
  async redirects() {
    return [
      {
        source: '/blog/tag/:slug',
        destination: '/blog/search?query=:slug',
        permanent: true,
      },
      {
        source: '/blog/tag/:slug/feed',
        destination: '/blog/search?query=:slug',
        permanent: true,
      },
      {
        source: '/blog/category/blog/:category/page/:page',
        destination: '/blog/category/:category/page/:page',
        permanent: true,
      },
      {
        source: '/بلاگ-افیلیو/page/:page',
        destination: '/blog/page/:page',
        permanent: true,
      },
      {
        source: '/pages/حریم خصوصی',
        destination: '/privacy-policy',
        permanent: true,
      },
      {
        source: '/pages/private-policy',
        destination: '/privacy-policy',
        permanent: true,
      },
      {
        source: '/pages/cookie-policy-doc',
        destination: '/cookie-policy',
        permanent: true,
      },
      {
        source: '/pages/قوانین کوکی',
        destination: '/cookie-policy',
        permanent: true,
      },
      {
        source: `/pages/${encodeURIComponent('فروشندگان')}`,
        destination: '/merchant',
        permanent: true,
      },
      {
        source: `/pages/${encodeURIComponent('ناشران')}`,
        destination: '/merchant',
        permanent: true,
      },
      {
        source: `/pages/${encodeURIComponent('درباره ما')}`,
        destination: '/about-us',
        permanent: true,
      },
      {
        source: `/pages/${encodeURIComponent('صفحه اصلی')}`,
        destination: '/',
        permanent: true,
      },
      {
        source: '/publisher-landing',
        destination: '/publisher',
        permanent: true,
      },
      {
        source: '/blog/category/guide',
        destination: '/blog/category/guide/page/1',
        permanent: true,
      },
      {
        source: '/blog/category/blog/marketing-general-articles/page/1',
        destination: '/blog/category/marketing-general-articles/page/1',
        permanent: true,
      },
      {
        source: '/blog/guide/faq',
        destination: '/blog/post/سوالات_متداول_سیستم_همکاری_در_فروش_افیلیو',
        permanent: true,
      },
      {
        source: `/${encodeURIComponent('سوالات-متداول-تب-پروفایل-کاربری')}`,
        destination: '/blog/post/سوالات_متداول_سیستم_همکاری_در_فروش_افیلیو',
        permanent: true,
      },
      {
        source: `/pages/${encodeURIComponent('قوانین و مقررات')}`,
        destination: '/terms-conditions',
        permanent: true,
      },
      {
        source: `/blog/blog/marketing-general-articles/${encodeURIComponent(
          'ایجاد-مشتریان-وفادار-در-fmcg',
        )}`,
        destination:
          '/blog/post/چند_نکته_برای_ایجاد_مشتریان_وفادار_در_صنعت_FMCG',
        permanent: true,
      },
      {
        source: `/blog/blog/${encodeURIComponent(
          'راهنمای-جامع-همکاری-در-فروش',
        )}`,
        destination:
          '/blog/post/راهنمای_جامع_همکاری_در_فروش؛_از_کجا_باید_شروع_کرد؟',
        permanent: true,
      },
      {
        source: `/api/blog/post/${encodeURIComponent(
          'راهنمای_جامع_همکاری_در_فروش؛_از_کجا_باید_شروع_کرد؟',
        )}`,
        destination:
          '/blog/post/راهنمای_جامع_همکاری_در_فروش؛_از_کجا_باید_شروع_کرد؟',
        permanent: true,
      },
      {
        source: `/blog/post/${encodeURIComponent(
          'آشنایی_با_پنل_ناشران_افیلیو',
        )}`,
        destination: '/blog/post/آموزش_قدم_به_قدم_کار_با_پنل_افیلیو',

        permanent: true,
      },
      {
        source: `/blog/blog/${encodeURIComponent(
          'آموزش-استفاده-از-پنل-کاربری-افیلیو-برا',
        )}`,
        destination: '/blog/post/آموزش_قدم_به_قدم_کار_با_پنل_افیلیو',

        permanent: true,
      },
      {
        source: `/blog/guide/${encodeURIComponent(
          'آموزش-استفاده-از-پنل-کاربری-افیلیو-برا',
        )}`,
        destination: '/blog/post/آموزش_قدم_به_قدم_کار_با_پنل_افیلیو',
        permanent: true,
      },
      {
        source: '/blog/guide/panel_tutorial',
        destination: '/blog/post/آموزش_قدم_به_قدم_کار_با_پنل_افیلیو',
        permanent: true,
      },
      {
        source: '/blog/best-practices/best-affiliate-marketing-examples',
        destination:
          '/blog/post/6_توصیه_برای_شروع_افیلیت_مارکتینگ_و_کسب_بهترین_نتیجه',
        permanent: true,
      },
      {
        source: `/blog/blog/${encodeURIComponent('شروع-افیلیت-مارکتینگ')}/feed`,
        destination:
          '/blog/post/6_توصیه_برای_شروع_افیلیت_مارکتینگ_و_کسب_بهترین_نتیجه',
        permanent: true,
      },
      {
        source: `/blog/sellers/${encodeURIComponent('شروع-افیلیت-مارکتینگ')}`,
        destination:
          '/blog/post/6_توصیه_برای_شروع_افیلیت_مارکتینگ_و_کسب_بهترین_نتیجه',
        permanent: true,
      },
      {
        source: `/blog/sellers/${encodeURIComponent(
          'شروع-افیلیت-مارکتینگ',
        )}/feed`,
        destination:
          '/blog/post/6_توصیه_برای_شروع_افیلیت_مارکتینگ_و_کسب_بهترین_نتیجه',
        permanent: true,
      },
      {
        source: `/blog/blog/${encodeURIComponent('میانگین-ارزش-سفارش-چیست')}`,
        destination:
          '/blog/post/میانگین_ارزش_سفارش_چیست_و_چگونه_آن_را_افزایش_دهیم_؟',
        permanent: true,
      },
      {
        source: `/blog/sellers/${encodeURIComponent(
          'میانگین-ارزش-سفارش-چیست',
        )}`,
        destination:
          '/blog/post/میانگین_ارزش_سفارش_چیست_و_چگونه_آن_را_افزایش_دهیم_؟',
        permanent: true,
      },
      {
        source: `/blog/blog/${encodeURIComponent('پیشنهاد-فروش-رد-نشدنی')}`,
        destination: '/blog/post/چگونه_یک_پیشنهاد_فروش_رد_نشدنی_ارائه_دهیم؟',
        permanent: true,
      },
      {
        source: `/blog/publishers/${encodeURIComponent(
          'پیشنهاد-فروش-رد-نشدنی',
        )}`,
        destination: '/blog/post/چگونه_یک_پیشنهاد_فروش_رد_نشدنی_ارائه_دهیم؟',
        permanent: true,
      },
      {
        source: `/api/blog/post/${encodeURIComponent(
          'جزئیات_ساختار_کمیسیون_فروشگاه_دیجی‌کالا',
        )}`,
        destination:
          '/blog/post/جزئیات_ساختار_کمیسیون_فروشگاه_دیجی%E2%80%8Cکالا',
        permanent: true,
      },
      {
        source: `/api/blog/post/${encodeURIComponent(
          'تاکتیک‌های_میکرواینفلوئنسر_مارکتینگ_در_FMCG_برای_جذب_و_حفظ_مشتریان',
        )}`,
        destination:
          '/blog/post/تاکتیک%E2%80%8Cهای_میکرواینفلوئنسر_مارکتینگ_در_FMCG_برای_جذب_و_حفظ_مشتریان',
        permanent: true,
      },
      {
        source: `/blog/blog/${encodeURIComponent('میکرو-اینفلوئنسر-مارکتینگ')}`,
        destination:
          '/blog/post/تاکتیک%E2%80%8Cهای_میکرواینفلوئنسر_مارکتینگ_در_FMCG_برای_جذب_و_حفظ_مشتریان',
        permanent: true,
      },
      {
        source: `/blog/blog/${encodeURIComponent(
          'میکرواینفلوئنسر-مارکتینگ-در-fmcg',
        )}`,
        destination:
          '/blog/post/تاکتیک%E2%80%8Cهای_میکرواینفلوئنسر_مارکتینگ_در_FMCG_برای_جذب_و_حفظ_مشتریان',
        permanent: true,
      },
      {
        source: `/api/blog/post/${encodeURIComponent(
          '6_نکته_برای_درآمدزایی_با_همکاری_در_فروش_در_بلاگ_مد_و_فشن',
        )}`,
        destination:
          '/blog/post/6_نکته_برای_درآمدزایی_با_همکاری_در_فروش_در_بلاگ_مد_و_فشن',
        permanent: true,
      },
      {
        source: `/api/blog/post/${encodeURIComponent(
          '5_اشتباه_ناشران_تازه‌کار',
        )}`,
        destination: '/blog/post/5_اشتباه_ناشران_تازه%E2%80%8Cکار',
        permanent: true,
      },
      {
        source: `/blog/publishers/${encodeURIComponent(
          'سودآورترین-نیچ-های-افیلیت-مارکتینگ',
        )}`,
        destination:
          '/blog/post/سودآورترین_نیچ_ها_برای_افیلیت_مارکتینگ_کدامند؟',
        permanent: true,
      },
      {
        source: `/blog/blog/${encodeURIComponent('معیار-در-افیلیت-مارکتینگ')}`,
        destination:
          '/blog/post/8_معیار_در_افیلیت_مارکتینگ_باید_به_آن_توجه_ویژه_کرد',
        permanent: true,
      },
      {
        source: `/blog/publishers/${encodeURIComponent(
          'معیار-در-افیلیت-مارکتینگ',
        )}`,
        destination:
          '/blog/post/8_معیار_در_افیلیت_مارکتینگ_باید_به_آن_توجه_ویژه_کرد',
        permanent: true,
      },
      {
        source: '/blog/publishers/affiliate-marketing-metrics',
        destination:
          '/blog/post/8_معیار_در_افیلیت_مارکتینگ_باید_به_آن_توجه_ویژه_کرد',
        permanent: true,
      },
      {
        source: `/api/blog/post/${encodeURIComponent(
          '6_راه_برای_اثبات_فواید_سیستم_همکاری_در_فروش',
        )}`,
        destination: '/blog/post/6_راه_برای_اثبات_فواید_سیستم_همکاری_در_فروش',
        permanent: true,
      },
      {
        source: `/blog/blog/${encodeURIComponent(
          'فواید-سیستم-همکاری-در-فروش',
        )}`,
        destination: '/blog/post/6_راه_برای_اثبات_فواید_سیستم_همکاری_در_فروش',
        permanent: true,
      },
      {
        source: `/api/blog/post/${encodeURIComponent(
          'چگونه_از_بازاریابی_ایمیلی_در_افیلیت_مارکتینگ_بهره_ببریم؟',
        )}`,
        destination:
          '/blog/post/چگونه_از_بازاریابی_ایمیلی_در_افیلیت_مارکتینگ_بهره_ببریم؟',
        permanent: true,
      },
      {
        source:
          '/blog/blog/affiliate-marketing-articles/email-marketing-in-affiliate-marketing',
        destination:
          '/blog/post/چگونه_از_بازاریابی_ایمیلی_در_افیلیت_مارکتینگ_بهره_ببریم؟',
        permanent: true,
      },
      {
        source: `/api/blog/post/${encodeURIComponent(
          'سودآورترین_نیچ_ها_برای_افیلیت_مارکتینگ_کدامند؟',
        )}`,
        destination:
          '/blog/post/سودآورترین_نیچ_ها_برای_افیلیت_مارکتینگ_کدامند؟',
        permanent: true,
      },
      {
        source: `/blog/blog/${encodeURIComponent(
          'همکاری-در-فروش-یا-اینفلوئنسر-مارکتینگ',
        )}`,
        destination: '/blog/post/همکاری_در_فروش_یا_اینفلوئنسر_مارکتینگ',
        permanent: true,
      },
      {
        source: `/blog/blog/${encodeURIComponent(
          'اینفلوئنسر-مارکتینگ-برای-همکاری-در-فر',
        )}/feed`,
        destination: '/blog/post/همکاری_در_فروش_یا_اینفلوئنسر_مارکتینگ',
        permanent: true,
      },
      {
        source: '/blog/sellers/influencers-vs-affiliate-marketers',
        destination: '/blog/post/همکاری_در_فروش_یا_اینفلوئنسر_مارکتینگ',
        permanent: true,
      },
      {
        source: `/blog/sellers/${encodeURIComponent(
          'اینفلوئنسر-مارکتینگ-برای-همکاری-در-فر',
        )}`,
        destination: '/blog/post/همکاری_در_فروش_یا_اینفلوئنسر_مارکتینگ',
        permanent: true,
      },
      {
        source: `/blog/blog/${encodeURIComponent(
          '8_علامتی_که_نشانگر_آمادگی_برند_برای_شروع_افیلیت_مارکتینگ_است',
        )}`,
        destination:
          '/blog/post/8_علامتی_که_نشانگر_آمادگی_برند_برای_شروع_افیلیت_مارکتینگ_است',
        permanent: true,
      },
      {
        source: '/blog/blog/fmcg-influencer-marketing-strategies',
        destination: '/blog/post/اینفلوئنسر_مارکتینگ_برای_محصولات_FMCG',
        permanent: true,
      },
      {
        source: '/blog/blog/affiliate-vs-influencer-marketing',
        destination: '/blog/post/اینفلوئنسر_مارکتینگ_برای_محصولات_FMCG',
        permanent: true,
      },
      {
        source: '/affiliate-vs-influencer-marketing',
        destination: '/blog/post/اینفلوئنسر_مارکتینگ_برای_محصولات_FMCG',
        permanent: true,
      },
      {
        source: '/blog/publishers/affiliate-vs-influencer-marketing',
        destination: '/blog/post/همکاری_در_فروش_یا_اینفلوئنسر_مارکتینگ',
        permanent: true,
      },
      {
        source: `/blog/affilio-news/${encodeURIComponent(
          'کمیسیون-سطح-فروشگاهی',
        )}`,
        destination: '/blog/post/سطوح_رسانه_و_کمیسیون_به_همراه_جزئیات',
        permanent: true,
      },
      {
        source: `/blog/blog/marketing-general-articles/${encodeURIComponent(
          'برنامه-وفاداری-مشتریان',
        )}`,
        destination:
          '/blog/post/چگونه_با_برنامه_وفاداری_مشتریان،_برند_خود_را_ارتقا_دهیم؟',
        permanent: true,
      },
      {
        source: `/blog/sellers/${encodeURIComponent('برنامه-وفاداری-مشتریان')}`,
        destination:
          '/blog/post/چگونه_با_برنامه_وفاداری_مشتریان،_برند_خود_را_ارتقا_دهیم؟',
        permanent: true,
      },
      {
        source: `/blog/sellers/${encodeURIComponent(
          'وفاداری-مشتری-با-همکاری-در-فروش',
        )}`,
        destination:
          '/blog/post/چگونه_با_برنامه_وفاداری_مشتریان،_برند_خود_را_ارتقا_دهیم؟',
        permanent: true,
      },
      {
        source: `/blog/blog/${encodeURIComponent(
          'تحقیقات-بازار-افیلیت-مارکتین',
        )}`,
        destination:
          '/blog/post/چگونه_برای_کمپین%E2%80%8Cهای_افیلیت_مارکتینگ_تحقیقات_بازار_انجام_دهیم؟',
        permanent: true,
      },
      {
        source: `/api/blog/post/${encodeURIComponent(
          'چگونه_برای_کمپین‌های_افیلیت_مارکتینگ_تحقیقات_بازار_انجام_دهیم؟',
        )}`,
        destination:
          '/blog/post/چگونه_برای_کمپین%E2%80%8Cهای_افیلیت_مارکتینگ_تحقیقات_بازار_انجام_دهیم؟',
        permanent: true,
      },
      {
        source: `/blog/online-marketing/${encodeURIComponent(
          'تحقیقات-بازار-افیلیت-مارکتینگ',
        )}`,
        destination:
          '/blog/post/چگونه_برای_کمپین%E2%80%8Cهای_افیلیت_مارکتینگ_تحقیقات_بازار_انجام_دهیم؟',
        permanent: true,
      },

      {
        source: `/blog/publishers/${encodeURIComponent(
          'سوشال_مدیا_مارکتینگ_برای_FMCG',
        )}`,
        destination: '/blog/post/سوشال_مدیا_مارکتینگ_برای_FMCG',
        permanent: true,
      },
      {
        source: `/api/blog/post/${encodeURIComponent(
          'سوشال-مدیا-مارکتینگ-برای-fmcg',
        )}`,
        destination: '/blog/post/سوشال_مدیا_مارکتینگ_برای_FMCG',
        permanent: true,
      },
      {
        source: '/blog/publishers/fmcg-social-media-marketing',
        destination: '/blog/post/سوشال_مدیا_مارکتینگ_برای_FMCG',
        permanent: true,
      },
      {
        source: `/blog/blog/${encodeURIComponent(
          'تحقیق-کلمه-کلیدی-همکاری-در-فروش',
        )}`,
        destination:
          '/blog/post/آموزش_تحقیق_کلمات_کلیدی_برای_بازاریابان_همکاری_در_فروش',
        permanent: true,
      },
      {
        source: `/blog/blog/${encodeURIComponent(
          'تحقیق-کلمه-کلیدی-همکاری-در-فروش',
        )}/feed`,
        destination:
          '/blog/post/آموزش_تحقیق_کلمات_کلیدی_برای_بازاریابان_همکاری_در_فروش',
        permanent: true,
      },
      {
        source: `/blog/online-marketing/${encodeURIComponent(
          'تحقیق-کلمه-کلیدی-همکاری-در-فروش',
        )}`,
        destination:
          '/blog/post/آموزش_تحقیق_کلمات_کلیدی_برای_بازاریابان_همکاری_در_فروش',
        permanent: true,
      },
      {
        source: `/blog/blog/${encodeURIComponent(
          'ارتباط-با-ناشران-جدید-همکاری-در-فروش',
        )}`,
        destination:
          '/blog/post/4_نکته_مهم_در_برقراری_ارتباط_با_ناشران_جدید_همکاری_در_فروش',
        permanent: true,
      },
      {
        source: `/blog/sellers/${encodeURIComponent(
          'ارتباط-با-ناشران-جدید-همکاری-در-فروش',
        )}`,
        destination:
          '/blog/post/4_نکته_مهم_در_برقراری_ارتباط_با_ناشران_جدید_همکاری_در_فروش',
        permanent: true,
      },
      {
        source: '/blog/blog/affiliate-for-online-retailers',
        destination:
          '/blog/post/افیلیت_مارکتینگ_برای_خرده%E2%80%8Cفروش%E2%80%8Cهای_آنلاین',
        permanent: true,
      },
      {
        source: '/blog/blog/افیلیت-مارکتینگ-برای-خرده-فروشهای',
        destination:
          '/blog/post/افیلیت_مارکتینگ_برای_خرده%E2%80%8Cفروش%E2%80%8Cهای_آنلاین',
        permanent: true,
      },
      {
        source: `/blog/sellers/${encodeURIComponent(
          'صرف-زمان-کمتر-برای-همکاری-در-فروش',
        )}`,
        destination:
          '/blog/post/چگونه_زمان_کمتری_برای_سیستم_همکاری_در_فروش_صرف_کنیم؟',
        permanent: true,
      },
      {
        source: `/blog/blog/${encodeURIComponent(
          'دیجیتال-مارکتینگ-برای-fmcg',
        )}`,
        destination: '/blog/post/دیجیتال_مارکتینگ_برای_FMCG',
        permanent: true,
      },
      {
        source: `/blog/blog/${encodeURIComponent(
          'دیجیتال-مارکتینگ-برای-fmcg',
        )}/feed`,
        destination: '/blog/post/دیجیتال_مارکتینگ_برای_FMCG',
        permanent: true,
      },
      {
        source: '/blog/publishers/fmcg-digital-marketing',
        destination: '/blog/post/دیجیتال_مارکتینگ_برای_FMCG',
        permanent: true,
      },
      {
        source: `/blog/blog/${encodeURIComponent(
          'مفاهیم-اولیه-افیلیت-مارکتینگ',
        )}`,
        destination: '/blog/post/مفاهیم_اولیه_افیلیت_مارکتینگ',
        permanent: true,
      },

      {
        source: `/blog/publishers/${encodeURIComponent(
          'مفاهیم-اولیه-افیلیت-مارکتینگ',
        )}`,
        destination: '/blog/post/مفاهیم_اولیه_افیلیت_مارکتینگ',
        permanent: true,
      },
      {
        source: `/api/blog/post/${encodeURIComponent(
          'مفاهیم-اولیه-افیلیت-مارکتینگ',
        )}`,
        destination: '/blog/post/مفاهیم_اولیه_افیلیت_مارکتینگ',
        permanent: true,
      },
      {
        source: `/api/blog/post/${encodeURIComponent(
          '۸_دلیل_برای_اثبات_موثر_بودن_افیلیت_مارکتینگ_در_صنعت_توریسم',
        )}`,
        destination:
          '/blog/post/۸_دلیل_برای_اثبات_موثر_بودن_افیلیت_مارکتینگ_در_صنعت_توریسم',
        permanent: true,
      },
      {
        source:
          '/blog/blog/affiliate-marketing-for-travel-and-tourism-businesses',
        destination:
          '/blog/post/۸_دلیل_برای_اثبات_موثر_بودن_افیلیت_مارکتینگ_در_صنعت_توریسم',
        permanent: true,
      },
      {
        source:
          '/blog/blog/affiliate-marketing-for-travel-and-tourism-businesses/feed',
        destination:
          '/blog/post/۸_دلیل_برای_اثبات_موثر_بودن_افیلیت_مارکتینگ_در_صنعت_توریسم',
        permanent: true,
      },
      {
        source:
          '/blog/blog/8-facts-why-affiliate-marketing-is-great-for-travel-and-tourism-businesses',
        destination:
          '/blog/post/۸_دلیل_برای_اثبات_موثر_بودن_افیلیت_مارکتینگ_در_صنعت_توریسم',
        permanent: true,
      },
      {
        source: `/blog/guide/${encodeURIComponent(
          'وبینار-معرفی-و-بررسی-نسخه-جدید-پلتفرم-ا',
        )}`,
        destination:
          '/blog/post/ویدئو_وبینار_معرفی_و_بررسی_نسخه_جدید_پلتفرم_افیلیو',
        permanent: true,
      },
      {
        source: `/blog/affilio-news/${encodeURIComponent(
          'امکانات-نسخه-جدید-پلتفرم-همکاری-در-فرو',
        )}`,
        destination:
          '/blog/post/ویدئو_وبینار_معرفی_و_بررسی_نسخه_جدید_پلتفرم_افیلیو',
        permanent: true,
      },
      {
        source: `/blog/blog/marketing-general-articles/${encodeURIComponent(
          'ارزش-طول-عمر-مشتری',
        )}`,
        destination:
          '/blog/post/ارزش_طول_عمر_مشتری_CLV_چیست_و_چگونه_محاسبه_می%E2%80%8Cشود؟',
        permanent: true,
      },
      {
        source: `/api/blog/post/${encodeURIComponent(
          'ارزش_طول_عمر_مشتری_CLV_چیست_و_چگونه_محاسبه_می‌شود؟',
        )}`,
        destination:
          '/blog/post/ارزش_طول_عمر_مشتری_CLV_چیست_و_چگونه_محاسبه_می%E2%80%8Cشود؟',
        permanent: true,
      },
      {
        source: '/blog/blog/how-to-create-content-for-affiliate-marketing',
        destination: '/blog/post/چگونه_برای_افیلیت_مارکتینگ_تولید_محتوا_کنیم؟',
        permanent: true,
      },
      {
        source: '/blog/publishers/content-providing-for-affiliate-marketing',
        destination: '/blog/post/چگونه_برای_افیلیت_مارکتینگ_تولید_محتوا_کنیم؟',
        permanent: true,
      },
      {
        source: `/blog/blog/${encodeURIComponent(
          'چگونه-برای-افیلیت-مارکتینگ-تولید-محتو',
        )}`,
        destination: '/blog/post/چگونه_برای_افیلیت_مارکتینگ_تولید_محتوا_کنیم؟',
        permanent: true,
      },
      {
        source: `/blog/publishers/${encodeURIComponent(
          'چگونه-برای-افیلیت-مارکتینگ-تولید-محتو',
        )}`,
        destination: '/blog/post/چگونه_برای_افیلیت_مارکتینگ_تولید_محتوا_کنیم؟',
        permanent: true,
      },
      {
        source: `/blog/blog/${encodeURIComponent(
          '5_مدل_پرداخت_کمیسیون_افیلیت_مارکتینگ_برای_برندها_تا_بهترین_نتیجه_را_بگیرند',
        )}`,
        destination:
          '/blog/post/5_مدل_پرداخت_کمیسیون_افیلیت_مارکتینگ_برای_برندها_تا_بهترین_نتیجه_را_بگیرند',
        permanent: true,
      },
      {
        source:
          '/blog/online-marketing/how-to-do-market-research-for-affiliate-marketing-campaigns',
        destination:
          '/blog/post/چگونه_از_نظرسنجی_برای_بهبود_برنامه_افیلیت_استفاده_کنیم؟',
        permanent: true,
      },
      {
        source:
          '/blog/blog/affiliate-marketing-articles/popups-in-affiliate-marketing',
        destination:
          '/blog/post/چگونه_با_پاپ_آپ_نرخ_تبدیل_را_در_افیلیت_مارکتینگ_افزایش_دهیم؟',
        permanent: true,
      },
      {
        source: `/api/blog/post/${encodeURIComponent(
          'چگونه_با_پاپ_آپ_نرخ_تبدیل_را_در_افیلیت_مارکتینگ_افزایش_دهیم؟',
        )}`,
        destination:
          '/blog/post/چگونه_با_پاپ_آپ_نرخ_تبدیل_را_در_افیلیت_مارکتینگ_افزایش_دهیم؟',
        permanent: true,
      },
      {
        source: '/blog/publishers/popups-in-affiliate-marketing',
        destination:
          '/blog/post/چگونه_با_پاپ_آپ_نرخ_تبدیل_را_در_افیلیت_مارکتینگ_افزایش_دهیم؟',
        permanent: true,
      },
      {
        source: '/blog/blog/the-importance-of-seo-for-affiliate-marketing',
        destination: '/blog/post/اهمیت_سئو_در_افیلیت_مارکتینگ',
        permanent: true,
      },
      {
        source: '/api/blog/post/the-importance-of-seo-for-affiliate-marketing',
        destination: '/blog/post/اهمیت_سئو_در_افیلیت_مارکتینگ',
        permanent: true,
      },
      {
        source: '/blog/sellers/affiliate-marketing-commission',
        destination:
          '/blog/post/5_مدل_پرداخت_کمیسیون_افیلیت_مارکتینگ_برای_برندها_تا_بهترین_نتیجه_را_بگیرند',
        permanent: true,
      },
      {
        source: `/blog/publishers/${encodeURIComponent(
          'ویژگی-های-یک-وبسایت-مناسب-برای-شروع-ه',
        )}`,
        destination: '/blog/post/ویژگی%E2%80%8Cهای_یک_وبسایت_مناسب_برای_شروع',
        permanent: true,
      },
      {
        source: `/blog/blog/marketing-general-articles/${encodeURIComponent(
          'اعتبار-در-بازاریابی',
        )}`,
        destination:
          '/blog/post/چرا_امروزه_اعتبار_در_بازاریابی_بیش_از_هر_زمان_دیگری_اهمیت_دارد؟',
        permanent: true,
      },
      {
        source: `/blog/sellers/${encodeURIComponent(
          '۵-اشتباه-ناشران-تازه-کار',
        )}`,
        destination: '/blog/post/5_اشتباه_ناشران_تازه%E2%80%8Cکار',
        permanent: true,
      },
      {
        source: `/blog/blog/${encodeURIComponent(
          'ریفرال-مارکتینگ-در-صنایع-b2b',
        )}`,
        destination:
          '/blog/post/آیا_ریفرال_مارکتینگ_در_صنایع_b2b_هم_جواب_می_دهد؟',
        permanent: true,
      },
      {
        source: `/api/blog/post/${encodeURIComponent(
          'آیا_ریفرال_مارکتینگ_در_صنایع_b2b_هم_جواب_می_دهد؟',
        )}`,
        destination:
          '/blog/post/آیا_ریفرال_مارکتینگ_در_صنایع_b2b_هم_جواب_می_دهد؟',
        permanent: true,
      },
      {
        source: `/blog/online-marketing/${encodeURIComponent('نیچ-مارکتینگ')}`,
        destination: '/blog/post/نیچ_مارکتینگ_چیست؟',
        permanent: true,
      },
      {
        source: '/blog/blog/niche-marketing/feed',
        destination: '/blog/post/نیچ_مارکتینگ_چیست؟',
        permanent: true,
      },
      {
        source: '/blog/online-marketing/niche-marketing',
        destination: '/blog/post/نیچ_مارکتینگ_چیست؟',
        permanent: true,
      },
      {
        source: `/blog/blog/${encodeURIComponent('نیچ-مارکتینگ')}`,
        destination: '/blog/post/نیچ_مارکتینگ_چیست؟',
        permanent: true,
      },
      {
        source: '/blog/publishers/what-data-should-be-tracked',
        destination:
          '/blog/post/چه_داده%E2%80%8Cهایی_را_باید_در_افیلیت_مارکتینگ_ردیابی_کرد؟',
        permanent: true,
      },
      {
        source: '/blog/publishers/online-advertising-strategies',
        destination: '/blog/post/راه%E2%80%8Cهای_افزایش_فروش_آنلاین',
        permanent: true,
      },
      {
        source: '/blog/sellers/8-signs-to-start-affiliate-program',
        destination:
          '/blog/post/8_علامتی_که_نشانگر_آمادگی_برند_برای_شروع_افیلیت_مارکتینگ_است',
        permanent: true,
      },
      {
        source: '/blog/blog/ways-to-increase-affiliate-sales',
        destination: '/blog/post/7_راه_برای_افزایش_فروش_افیلیو',
        permanent: true,
      },
      {
        source: `/blog/sellers/${encodeURIComponent(
          'افیلیت-مارکتینگ-برای-saas',
        )}`,
        destination: '/blog/post/افیلیت_مارکتینگ_برای_SaaSها',
        permanent: true,
      },
      {
        source: `/api/blog/post/${encodeURIComponent(
          'افیلیت-مارکتینگ-برای-saas',
        )}`,
        destination: '/blog/post/افیلیت_مارکتینگ_برای_SaaSها',
        permanent: true,
      },
      {
        source: `/blog/blog/${encodeURIComponent('افیلیت-مارکتینگ-برای-saas')}`,
        destination: '/blog/post/افیلیت_مارکتینگ_برای_SaaSها',
        permanent: true,
      },
      {
        source: '/blog/sellers/saas-affiliate-marketing',
        destination: '/blog/post/افیلیت_مارکتینگ_برای_SaaSها',
        permanent: true,
      },
      {
        source: `/blog/sellers/${encodeURIComponent(
          'روابط-عمومی-و-همکاری-در-فروش',
        )}`,
        destination:
          '/blog/post/چگونه_از_همکاری_در_فروش_برای_بررسی_عملکرد_روابط_عمومی_استفاده_کنیم؟',
        permanent: true,
      },
      {
        source: `/blog/blog/affiliate-marketing-articles/${encodeURIComponent(
          'روابط-عمومی-و-همکاری-در-فروش',
        )}`,
        destination:
          '/blog/post/چگونه_از_همکاری_در_فروش_برای_بررسی_عملکرد_روابط_عمومی_استفاده_کنیم؟',
        permanent: true,
      },
      {
        source: `/api/blog/post/${encodeURIComponent(
          'چرا_افیلیت_مارکتینگ_جایگزین_مناسبی_برای_تبلیغات_پولی_است؟',
        )}`,
        destination:
          '/blog/post/چرا_افیلیت_مارکتینگ_جایگزین_مناسبی_برای_تبلیغات_پولی_است؟',
        permanent: true,
      },
      {
        source: `/api/blog/post/${encodeURIComponent(
          'طرح_تشویقی_ناشران_برای_اولین_بار',
        )}`,
        destination: '/blog/post/طرح_تشویقی_ناشران_برای_اولین_بار',
        permanent: true,
      },
      // {
      //   source: `/blog/blog/${encodeURIComponent('رسانه-های-اجتماعی-و-سئو')}`,
      //   destination:
      //     '/blog/post/رسانه%E2%80%8Cهای_اجتماعی_و_سئو:_چرا_رسانه%E2%80%8Cهای_اجتماعی_از_دید_سئو_نیز_اهمیت_دارند؟',
      //   permanent: true,
      //},
      // {
      //   source: `/blog/blog/${encodeURIComponent('رسانه-های-اجتماعی-و-سئو')}`,
      //   destination:
      //     '/blog/post/رسانه%E2%80%8Cهای_اجتماعی_و_سئو:_چرا_رسانه%E2%80%8Cهای_اجتماعی_از_دید_سئو_نیز_اهمیت_دارند؟',
      //   permanent: true,
      // },
      // {
      //   source: `/blog/publishers/${encodeURIComponent('رسانه-های-اجتماعی-و-سئو')}`,
      //   destination:
      //     '/blog/post/رسانه%E2%80%8Cهای_اجتماعی_و_سئو:_چرا_رسانه%E2%80%8Cهای_اجتماعی_از_دید_سئو_نیز_اهمیت_دارند؟',
      //   permanent: true,
      // },
      // {
      //   source: '/blog/publishers/fmcg-social-media-marketing',
      //   destination:
      //     '/blog/post/رسانه%E2%80%8Cهای_اجتماعی_و_سئو:_چرا_رسانه%E2%80%8Cهای_اجتماعی_از_دید_سئو_نیز_اهمیت_دارند؟',
      //   permanent: true,
      // },
      {
        source: `/blog/blog/${encodeURIComponent(
          'خلاقیت-در-محتوای-تبلیغاتی-برای-fmcg',
        )}`,
        destination: '/blog/post/خلاقیت_در_محتوای_تبلیغاتی_برای_FMCG',
        permanent: true,
      },
      {
        source: `/blog/blog/${encodeURIComponent(
          'خلاقیت-در-محتوای-تبلیغاتی-برای-fmcg',
        )}/feed`,
        destination: '/blog/post/خلاقیت_در_محتوای_تبلیغاتی_برای_FMCG',
        permanent: true,
      },
      {
        source: `/blog/publishers/${encodeURIComponent(
          'خلاقیت-در-محتوای-تبلیغاتی-برای-fmcg',
        )}`,
        destination: '/blog/post/خلاقیت_در_محتوای_تبلیغاتی_برای_FMCG',
        permanent: true,
      },
      {
        source: '/blog/publishers/creativity-in-fmcg-ads',
        destination: '/blog/post/خلاقیت_در_محتوای_تبلیغاتی_برای_FMCG',
        permanent: true,
      },
      {
        source: `/blog/guide/${encodeURIComponent(
          'سطوح-رسانه-و-کمیسیون-به-همراه-جزئیات',
        )}`,
        destination: '/blog/post/سطوح_رسانه_و_کمیسیون_به_همراه_جزئیات',
        permanent: true,
      },
      {
        source: `/blog/blog/${encodeURIComponent('انواع-افیلیت-مارکتینگ')}`,
        destination: '/blog/post/انواع_افیلیت_مارکتینگ',
        permanent: true,
      },
      {
        source: '/affiliate-types',
        destination: '/blog/post/انواع_افیلیت_مارکتینگ',
        permanent: true,
      },
      {
        source: '/بلاگ-افیلیو',
        destination: '/blog',
        permanent: true,
      },
      {
        source: `/blog/publishers/${encodeURIComponent(
          'انواع-افیلیت-مارکتینگ',
        )}`,
        destination: '/blog/post/انواع_افیلیت_مارکتینگ',
        permanent: true,
      },
      {
        source: '/blog/publishers/affiliate-types',
        destination: '/blog/post/انواع_افیلیت_مارکتینگ',
        permanent: true,
      },
      {
        source: `/blog/sellers/${encodeURIComponent(
          'ایجاد-مشتریان-وفادار-در-fmcg',
        )}`,
        destination:
          '/blog/post/چند_نکته_برای_ایجاد_مشتریان_وفادار_در_صنعت_FMCG',
        permanent: true,
      },
      {
        source: `/blog/publishers/${encodeURIComponent(
          'افیلیت-مارکتینگ-محصول-فیزیکی-دیجیتال',
        )}`,
        destination: '/blog/post/تفاوت_افیلیت_مارکتینگ_محصول_فیزیکی_و_دیجیتال ',
        permanent: true,
      },
      {
        source: '/blog/blog/some-strategies-to-increase-online-sales',
        destination: '/blog/post/راه%E2%80%8Cهای_افزایش_فروش_آنلاین',
        permanent: true,
      },
      {
        source: '/blog/some-strategies-to-increase-online-sales',
        destination: '/blog/post/راه%E2%80%8Cهای_افزایش_فروش_آنلاین',
        permanent: true,
      },
      // {
      //   source: `/api/blog/post/${encodeURIComponent('چگونه_اینفلوئنسر_شویم؟_راهنمای_مقدماتی_+_نمونه_موردی')}`,
      //   destination:
      //     '/blog/post/چگونه_اینفلوئنسر_شویم؟_راهنمای_مقدماتی_+_نمونه_موردی',
      //   permanent: true,
      // },
      {
        source: '/blog/sellers/affiliate-marketing-vs-paid-advertising',
        destination:
          '/blog/post/چرا_افیلیت_مارکتینگ_جایگزین_مناسبی_برای_تبلیغات_پولی_است؟',
        permanent: true,
      },
      {
        source: '/blog/blog/affiliate-marketing-vs-paid-advertising',
        destination:
          '/blog/post/چرا_افیلیت_مارکتینگ_جایگزین_مناسبی_برای_تبلیغات_پولی_است؟',
        permanent: true,
      },
      {
        source: '/blog/blog/what-is-direct-response-marketing',
        destination: '/blog/post/بازاریابی_پاسخ_مستقیم_چیست؟',
        permanent: true,
      },
      {
        source: '/blog/online-marketing/direct-response-marketing',
        destination: '/blog/post/بازاریابی_پاسخ_مستقیم_چیست؟',
        permanent: true,
      },
      {
        source: `/blog/online-marketing/${encodeURIComponent(
          'بازاریابی-پاسخ-مستقیم-چیست',
        )}`,
        destination: '/blog/post/بازاریابی_پاسخ_مستقیم_چیست؟',
        permanent: true,
      },
      {
        source: `/api/blog/post/${encodeURIComponent(
          'چگونه_همکاری_در_فروش_به_رشد_برند_در_زمان_رکود_اقتصادی_کمک_می_کند؟',
        )}`,
        destination:
          '/blog/post/چگونه_همکاری_در_فروش_به_رشد_برند_در_زمان_رکود_اقتصادی_کمک_می_کند؟',
        permanent: true,
      },
      {
        source: `/api/blog/post/${encodeURIComponent(
          'تغییرات_مدل_کسب_درآمد_از_فروشگاه_دیجی‌کالا',
        )}`,
        destination:
          '/blog/post/جزئیات_ساختار_کمیسیون_فروشگاه_دیجی%E2%80%8Cکالا',
        permanent: true,
      },
      {
        source: '/blog/blog/how-to-prepare-business-for-a-recession',
        destination:
          '/blog/post/چگونه_کسب_و_کار_خود_را_برای_زمان_رکود_آماده_کنیم؟',
        permanent: true,
      },
      {
        source: `/blog/publishers/${encodeURIComponent(
          '7-معیار-افزایش-فروش-ناشران',
        )}`,
        destination: '/blog/post/7_معیار_برای_کمک_به_افزایش_فروش_ناشران',
        permanent: true,
      },
      // {
      //   source: `/blog/blog/marketing-general-articles/${encodeURIComponent('افزایش-محتوای-تولید-شده-توسط-کاربر')}`,
      //   destination:
      //     '/blog/post/8_راه_برای_افزایش_محتوای_تولید_شده_توسط_کاربران_(UGC)',
      //   permanent: true,
      // },
      {
        source: `/api/blog/post/${encodeURIComponent(
          'افیلیت_مارکتینگ_چگونه_باعث_رشد_استارت‌آپ‌ها_می‌شود؟',
        )}`,
        destination: '/blog/post',
        permanent: true,
      },
      {
        source: `/api/blog/post/${encodeURIComponent(
          'چرا_اینفلوئنسرها_همکاران_فروش_فوق‌العاده‌ای_هستند؟',
        )}`,
        destination:
          '/blog/post/چرا_اینفلوئنسرها_همکاران_فروش_فوق%E2%80%8Cالعاده%E2%80%8Cای_هستند؟',
        permanent: true,
      },
      {
        source: `/blog/blog/${encodeURIComponent(
          '8_معیار_در_افیلیت_مارکتینگ_باید_به_آن_توجه_ویژه_کرد',
        )}`,
        destination:
          '/blog/post/8_معیار_در_افیلیت_مارکتینگ_باید_به_آن_توجه_ویژه_کرد',
        permanent: true,
      },
      {
        source: `/api/blog/post/${encodeURIComponent(
          'چگونه_برای_کمپین‌های_افیلیت_مارکتینگ_تحقیقات_بازار_انجام_دهیم؟',
        )}`,
        destination:
          '/blog/post/چگونه_برای_کمپین%E2%80%8Cهای_افیلیت_مارکتینگ_تحقیقات_بازار_انجام_دهیم؟',
        permanent: true,
      },
      {
        source: '/blog/online-marketing/how-to-upsell-like-a-pro',
        destination:
          '/blog/post/%DA%86%DA%AF%D9%88%D9%86%D9%87_%D9%85%D8%A7%D9%86%D9%86%D8%AF_%DB%8C%DA%A9_%D8%AD%D8%B1%D9%81%D9%87_%D8%A7%DB%8C_%D8%A2%D9%BE%D8%B3%D9%84_%28Upsell%29_%D8%A7%D9%86%D8%AC%D8%A7%D9%85_%D8%AF%D9%87%DB%8C%D9%85%D8%9F',
        permanent: true,
      },
      {
        source: `/api/blog/post/%DA%86%DA%AF%D9%88%D9%86%D9%87_%D9%85%D8%A7%D9%86%D9%86%D8%AF_%DB%8C%DA%A9_%D8%AD%D8%B1%D9%81%D9%87_%D8%A7%DB%8C_%D8%A2%D9%BE%D8%B3%D9%84_%28Upsell%29_%D8%A7%D9%86%D8%AC%D8%A7%D9%85_%D8%AF%D9%87%DB%8C%D9%85%D8%9F`,
        destination:
          '/blog/post/%DA%86%DA%AF%D9%88%D9%86%D9%87_%D9%85%D8%A7%D9%86%D9%86%D8%AF_%DB%8C%DA%A9_%D8%AD%D8%B1%D9%81%D9%87_%D8%A7%DB%8C_%D8%A2%D9%BE%D8%B3%D9%84_%28Upsell%29_%D8%A7%D9%86%D8%AC%D8%A7%D9%85_%D8%AF%D9%87%DB%8C%D9%85%D8%9F',
        permanent: true,
      },
      {
        source: `/blog/blog/${encodeURIComponent('آپسل')}`,
        destination:
          '/blog/post/%DA%86%DA%AF%D9%88%D9%86%D9%87_%D9%85%D8%A7%D9%86%D9%86%D8%AF_%DB%8C%DA%A9_%D8%AD%D8%B1%D9%81%D9%87_%D8%A7%DB%8C_%D8%A2%D9%BE%D8%B3%D9%84_%28Upsell%29_%D8%A7%D9%86%D8%AC%D8%A7%D9%85_%D8%AF%D9%87%DB%8C%D9%85%D8%9F',
        permanent: true,
      },
      // {
      //   source: `/blog/blog/${encodeURIComponent('وفاداری_به_برند:_هر_آنچه_که_فروشندگان_همکاری_در_فروش_باید_بدانند')}`,
      //   destination:
      //     '/blog/post/وفاداری_به_برند:_هر_آنچه_که_فروشندگان_همکاری_در_فروش_باید_بدانند',
      //   permanent: true,
      // },
      // {
      //   source: `/api/blog/post/${encodeURIComponent('وفاداری_به_برند%3A_هر_آنچه_که_فروشندگان_همکاری_در_فروش_باید_بدانند')}`,
      //   destination:
      //     '/blog/post/وفاداری_به_برند:_هر_آنچه_که_فروشندگان_همکاری_در_فروش_باید_بدانند',
      //   permanent: true,
      // },
      {
        source:
          '/blog/blog/marketing-general-articles/affiliate-marketing-metaverse',
        destination:
          '/blog/post/متاورس_چه_تاثیری_بر_آینده_افیلیت_مارکتینگ_می%E2%80%8Cگذارد؟',
        permanent: true,
      },
      {
        source: '/blog/blog/affiliate-marketing-metaverse',
        destination:
          '/blog/post/متاورس_چه_تاثیری_بر_آینده_افیلیت_مارکتینگ_می%E2%80%8Cگذارد؟',
        permanent: true,
      },
      // {
      //   source: `/api/blog/post/${encodeURIComponent('چرا_برندها_باید_مشوق_افیلیت‌ها_برای_تولید_محتوای_با_کیفیت_باشند؟')}`,
      //   destination:
      //     '/blog/post/چرا_برندها_باید_مشوق_افیلیت%E2%80%8Cها_برای_تولید_محتوای_با_کیفیت_باشند؟',
      //   permanent: true,
      // },
      {
        source: `/api/blog/post/${encodeURIComponent(
          '4_استراتژی_خوب_برای_افزایش_نرخ_بازگشت_کاربران',
        )}`,
        destination: '/blog/post/4_استراتژی_خوب_برای_افزایش_نرخ_بازگشت_کاربران',
        permanent: true,
      },
      {
        source: `/blog/online-marketing/${encodeURIComponent(
          'افزایش-نرخ-بازگشت-کاربران',
        )}`,
        destination: '/blog/post/4_استراتژی_خوب_برای_افزایش_نرخ_بازگشت_کاربران',
        permanent: true,
      },
      {
        source: `/blog/blog/${encodeURIComponent('افزایش-نرخ-بازگشت-کاربران')}`,
        destination: '/blog/post/4_استراتژی_خوب_برای_افزایش_نرخ_بازگشت_کاربران',
        permanent: true,
      },
      {
        source: `/blog/sellers/${encodeURIComponent(
          'استفاده-از-نظرسنجی-در-افیلیت-مارکتینگ',
        )}`,
        destination:
          '/blog/post/چگونه_از_نظرسنجی_برای_بهبود_برنامه_افیلیت_استفاده_کنیم؟',
        permanent: true,
      },
      {
        source: `/blog/blog/${encodeURIComponent(
          'چگونه-اینفلوئنسر-شویم',
        )}/feed`,
        destination: '/blog/post',
        permanent: true,
      },
      {
        source: `/api/blog`,
        destination: '/blog',
        permanent: true,
      },
      {
        source: `/blog/publishers/how-to-build-an-offer`,
        destination: '/blog/post/چگونه_یک_پیشنهاد_فروش_رد_نشدنی_ارائه_دهیم؟',
        permanent: true,
      },
      {
        source: `/blog/blog/${encodeURIComponent(
          'استراتژی-همکاری-در-فروش-اینستاگرام',
        )}`,
        destination:
          '/blog/post/آموزش_ایجاد_استراتژی_همکاری_در_فروش_در_اینستاگرام',
        permanent: true,
      },
      {
        source: `/blog/blog/${encodeURIComponent(
          'ویژگیهای-یک-برنامه-وفاداری-مشتری',
        )}`,
        destination:
          '/blog/post/۷_ویژگی_یک_برنامه_وفاداری_مشتری_موفق_در_سال_۲۰۲۲',
        permanent: true,
      },
      //  {
      //   source: '/blog/blog/colours-marketing-advertising',
      //   destination: '/blog/post/چگونه_از_رنگ%E2%80%8Cها_در_بازاریابی_استفاده_کنیم؟_(روانشناسی_رنگ%E2%80%8Cها)',
      //   permanent: true,
      // },
      //{
      //   source: `/api/blog/post/${encodeURIComponent('')}`,
      //   destination: '/blog/post',
      //   permanent: true,
      // },
    ];
  },
};
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true' ,
});
module.exports = withBundleAnalyzer({
  ...nextConfig,
});


// Injected content via Sentry wizard below

const { withSentryConfig } = require('@sentry/nextjs');

module.exports = withBundleAnalyzer(
  withSentryConfig(
    nextConfig,
    {
      // For all available options, see:
      // https://github.com/getsentry/sentry-webpack-plugin#options

      org: 'sentry',
      project: 'affilio-front',
      url: 'https://clog.affilio.ir/',

      // Only print logs for uploading source maps in CI
      silent: true,

      // For all available options, see:
      // https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

      // Upload a larger set of source maps for prettier stack traces (increases build time)
      widenClientFileUpload: true,

      // Uncomment to route browser requests to Sentry through a Next.js rewrite to circumvent ad-blockers.
      // This can increase your server load as well as your hosting bill.
      // Note: Check that the configured route will not match with your Next.js middleware, otherwise reporting of client-
      // side errors will fail.
      // tunnelRoute: "/monitoring",

      // Hides source maps from generated client bundles
      hideSourceMaps: true,

      // Automatically tree-shake Sentry logger statements to reduce bundle size
      disableLogger: true,

      // Enables automatic instrumentation of Vercel Cron Monitors. (Does not yet work with App Router route handlers.)
      // See the following for more information:
      // https://docs.sentry.io/product/crons/
      // https://vercel.com/docs/cron-jobs
      automaticVercelMonitors: true,
    },
  ),
);
