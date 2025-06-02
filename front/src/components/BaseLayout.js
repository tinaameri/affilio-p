import { useContext, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Script from 'next/script';
import { useRouter } from 'next/router';
import { NextSeo } from 'next-seo';

import Header from '@/components/GeneralHeader';
import Footer from '@/components/GeneralFooter';
import { ModalWithReducer } from '@/context/ModalProvider';
import { displaySDKStatus } from '@/utils/sdkDebugger';

// داینامیک ایمپورت کردن مدال‌ها (SSR=false) تا bundle اولیه کوچک بماند
const RequestDemoModal = dynamic(
  () => import('@/components/modal/RequestDemoModal'),
  { ssr: false },
);
const SuccessModal = dynamic(() => import('@/components/modal/SuccessModal'), {
  ssr: false,
});
const GDPR = dynamic(() => import('@/components/modal/GDPR'), { ssr: false });

export default function BaseLayout({ config, children, slug }) {
  const { modalOpenState } = useContext(ModalWithReducer);
  const router = useRouter();

  // نمایش یا عدم نمایش GDPR بر اساس مسیر
  const shouldHideGDPR = router.pathname.startsWith('/users');

  // مقداری برای نگه داشتن وضعیت analytics از localStorage
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);

  useEffect(() => {
    // قرائت گزینهٔ analytics از localStorage (اگر وجود دارد)
    try {
      const raw = localStorage.getItem('option');
      if (raw) {
        const parsed = JSON.parse(raw);
        setAnalyticsEnabled(parsed.analytics === true);
      }
    } catch {
      setAnalyticsEnabled(false);
    }

    // در محیط development، نمایش وضعیت SDK بعد از 3 ثانیه
    if (process.env.NODE_ENV === 'development') {
      const timer = setTimeout(() => {
        displaySDKStatus();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [modalOpenState?.showModalGpdr]);

  return (
    <>
      {/* ۱. NextSeo برای تنظیم عنوان و متا */}
      <NextSeo titleTemplate="%s - افیلیو" />

      {/* ۲. InTrack SDK با strategy="lazyOnload" */}
      <Script
        src="https://static1.intrack.ir/api/web/download/sdk/v1/inTrack.min.js"
        strategy="lazyOnload"
        onLoad={() => {
          // بررسی اینکه SDK قبلاً بارگذاری نشده باشد
          if (window.InTrack && window.Intk) {
            console.log('InTrack SDK already loaded');
            return;
          }

          try {
            // تنظیم InTrack object
            window.InTrack = window.InTrack || {};
            window.Intk =
              window.Intk ||
              function () {
                (window.InTrack.q = window.InTrack.q || []).push(arguments);
              };

            // تنظیمات SDK
            const config = {
              app_key: 'AAAAGg',
              auth_key: 'a8cf0ed4-d915-44bf-9645-2b72a349036c',
              public_key:
                'BPbiuDzDiduVxrx4pxSZynQ9ianfmIYD7oC_GJ-Mg7bQvyzkAf8NuPDHuBicjRVkMPkwmg-xurke8kgC12TRLD4=',
              yektanet_syncing: true,
              mediaad_syncing: true,
            };

            // مقداردهی اولیه SDK
            if (window.InTrack.init) {
              window.InTrack.init(config);
            }

            // فعال‌سازی On-Site Messaging
            window.Intk('initOnSiteMessaging', {});

            console.log('InTrack SDK initialized successfully');
          } catch (error) {
            console.error('Error initializing InTrack SDK:', error);
          }
        }}
        onError={(error) => {
          console.error('Failed to load InTrack SDK:', error);
        }}
      />

      {/* ۳. GTM فقط در صورتی که analyticsEnabled=true باشد */}
      {analyticsEnabled && (
        <Script
          id="gtm-script"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-5265DB7S"
          strategy="lazyOnload"
          onLoad={() => {
            // اگر داده‌ها نیاز به کار بیشتری داشتند
            // (معمولاً همین جا کافی است چون GTM خودش dataLayer را تنظیم می‌کند)
            (function (w, d, s, l, i) {
              w[l] = w[l] || [];
              w[l].push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
              var f = d.getElementsByTagName(s)[0],
                j = d.createElement(s),
                dl = l != 'dataLayer' ? '&l=' + l : '';
              j.async = true;
              j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
              f.parentNode.insertBefore(j, f);
            })(window, document, 'script', 'dataLayer', 'GTM-5265DB7S');
          }}
        />
      )}

      {/* ۴. Header */}
      <Header
        links={config?.Navigation}
        logo={config?.logo}
        slug={slug}
        button={config?.header_button}
        top_banner={config?.top_banner}
      />

      {/* ۵. کانتنت اصلی */}
      <main
        className="main-box fixed-pattern"
        style={{ marginTop: config?.top_banner ? '182px' : 'unset' }}
      >
        {children}
      </main>

      {/* ۶. Footer */}
      <Footer
        links={config?.footerNavigation || []}
        logo={config?.logo}
        trust={config?.trust_logo || []}
        copy_right={config?.copy_right}
        social={config?.social_media}
        newsletter={config?.newsletter}
        article={config?.footer_article}
      />

      {/* ۷. مدال‌ها (داینامیک) */}
      <RequestDemoModal />
      <SuccessModal />

      {/* ۸. GDPR (اگر صفحه مربوطه قابل نمایش باشد) */}
      {!shouldHideGDPR && <GDPR content={config?.Gdpr} />}
    </>
  );
}
