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
  //const { modalOpenState } = useContext(ModalWithReducer);
  const router = useRouter();

  // نمایش یا عدم نمایش GDPR بر اساس مسیر
  const shouldHideGDPR = router.pathname.startsWith('/users');

  return (
    <>
      {/* ۱. NextSeo برای تنظیم عنوان و متا */}
      <NextSeo titleTemplate="%s - افیلیو" />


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
