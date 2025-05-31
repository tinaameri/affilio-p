import { useEffect, useCallback } from 'react';

// Custom hook برای مدیریت third party scripts
export const useThirdPartyScripts = () => {
  // بارگذاری script با تأخیر برای بهینه‌سازی پرفورمنس
  const loadScriptWithDelay = useCallback((scriptFunction, delay = 300) => {
    if (document.readyState === 'complete') {
      setTimeout(scriptFunction, delay);
    } else {
      window.addEventListener('load', () => {
        setTimeout(scriptFunction, delay);
      });
    }
  }, []);

  // بارگذاری script هنگام scroll
  const loadScriptOnScroll = useCallback((scriptFunction, threshold = 0.1) => {
    let hasLoaded = false;

    const handleScroll = () => {
      if (hasLoaded) return;

      const scrollPosition = window.scrollY + window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollPercentage = scrollPosition / documentHeight;

      if (scrollPercentage >= threshold) {
        scriptFunction();
        hasLoaded = true;
        window.removeEventListener('scroll', handleScroll);
      }
    };

    window.addEventListener('scroll', handleScroll);

    // پاکسازی event listener
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // بارگذاری script با Intersection Observer
  const loadScriptOnIntersection = useCallback(
    (scriptFunction, targetSelector = 'footer') => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              scriptFunction();
              observer.disconnect();
            }
          });
        },
        {
          threshold: 0.1,
        },
      );

      const target = document.querySelector(targetSelector);
      if (target) {
        observer.observe(target);
      } else {
        // اگر target پیدا نشد، پس از 2 ثانیه بارگذاری کن
        setTimeout(scriptFunction, 2000);
      }

      return () => observer.disconnect();
    },
    [],
  );

  // بارگذاری script با Idle Callback
  const loadScriptOnIdle = useCallback((scriptFunction) => {
    if ('requestIdleCallback' in window) {
      requestIdleCallback(
        () => {
          scriptFunction();
        },
        { timeout: 3000 },
      );
    } else {
      // fallback برای مرورگرهای قدیمی
      setTimeout(scriptFunction, 1000);
    }
  }, []);

  return {
    loadScriptWithDelay,
    loadScriptOnScroll,
    loadScriptOnIntersection,
    loadScriptOnIdle,
  };
};

// Hook برای مدیریت analytics scripts
export const useAnalyticsScripts = (userConsent = false) => {
  const { loadScriptWithDelay } = useThirdPartyScripts();

  useEffect(() => {
    if (!userConsent) return;

    // بارگذاری Google Analytics
    const loadGoogleAnalytics = () => {
      // کد Google Analytics شما
      console.log('Google Analytics loaded');
    };

    // بارگذاری با تأخیر برای بهینه‌سازی پرفورمنس
    loadScriptWithDelay(loadGoogleAnalytics, 500);
  }, [userConsent, loadScriptWithDelay]);
};

// Hook برای مدیریت marketing scripts
export const useMarketingScripts = (userConsent = false) => {
  const { loadScriptOnIdle } = useThirdPartyScripts();

  useEffect(() => {
    if (!userConsent) return;

    // بارگذاری Facebook Pixel یا سایر marketing scripts
    const loadMarketingScripts = () => {
      // کد marketing scripts شما
      console.log('Marketing scripts loaded');
    };

    // بارگذاری در زمان idle برای کاهش تأثیر روی پرفورمنس
    loadScriptOnIdle(loadMarketingScripts);
  }, [userConsent, loadScriptOnIdle]);
};
