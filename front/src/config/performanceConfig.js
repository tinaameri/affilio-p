// تنظیمات پرفورمنس برای third party scripts
export const performanceConfig = {
  // تنظیمات کلی
  general: {
    // تأخیر پیش‌فرض برای بارگذاری scripts (میلی‌ثانیه)
    defaultDelay: 300,
    
    // تأخیر برای scripts کم اولویت
    lowPriorityDelay: 500,
    
    // تأخیر برای scripts در صفحات mobile
    mobileDelay: 400,
    
    // آستانه scroll برای بارگذاری lazy scripts (درصد)
    scrollThreshold: 0.2,
  },

  // تنظیمات مخصوص scripts
  scripts: {
    intrack: {
      priority: 'low',
      loadMethod: 'afterLoad', // 'afterLoad', 'onScroll', 'onIdle', 'onIntersection'
      delay: 300,
      dependencies: [],
    },
    
    analytics: {
      priority: 'medium',
      loadMethod: 'afterLoad',
      delay: 200,
      dependencies: [],
    },
    
    gtag: {
      priority: 'low',
      loadMethod: 'onIdle',
      delay: 500,
      dependencies: ['analytics'],
    },
    
    hotjar: {
      priority: 'low',
      loadMethod: 'onScroll',
      delay: 800,
      scrollThreshold: 0.3,
    },
    
    facebookPixel: {
      priority: 'low', 
      loadMethod: 'onIdle',
      delay: 600,
      dependencies: [],
    },
  },

  // تنظیمات مخصوص دستگاه
  device: {
    // تنظیمات برای اتصالات کند
    slowConnection: {
      enabled: true,
      extraDelay: 1000,
      disableLowPriorityScripts: false,
    },
    
    // تنظیمات برای mobile
    mobile: {
      enabled: true,
      extraDelay: 200,
      reducedFunctionality: false,
    },
  },

  // تنظیمات بهینه‌سازی
  optimization: {
    // استفاده از requestIdleCallback
    useIdleCallback: true,
    
    // استفاده از Intersection Observer
    useIntersectionObserver: true,
    
    // بررسی کیفیت اتصال
    checkConnectionQuality: true,
    
    // تجمیع درخواست‌های script
    batchRequests: true,
  }
};

// تابع برای تشخیص کیفیت اتصال
export const getConnectionQuality = () => {
  if ('connection' in navigator) {
    const connection = navigator.connection;
    
    // اتصال کند
    if (connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g') {
      return 'slow';
    }
    
    // اتصال متوسط
    if (connection.effectiveType === '3g') {
      return 'medium';
    }
    
    // اتصال سریع
    return 'fast';
  }
  
  // پیش‌فرض اگر اطلاعاتی در دسترس نباشد
  return 'medium';
};

// تابع برای تشخیص دستگاه mobile
export const isMobileDevice = () => {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
};

// تابع برای محاسبه تأخیر بهینه
export const calculateOptimalDelay = (scriptName) => {
  const scriptConfig = performanceConfig.scripts[scriptName];
  const connectionQuality = getConnectionQuality();
  const isMobile = isMobileDevice();
  
  let delay = scriptConfig?.delay || performanceConfig.general.defaultDelay;
  
  // افزایش تأخیر برای اتصالات کند
  if (connectionQuality === 'slow') {
    delay += performanceConfig.device.slowConnection.extraDelay;
  }
  
  // افزایش تأخیر برای mobile
  if (isMobile && performanceConfig.device.mobile.enabled) {
    delay += performanceConfig.device.mobile.extraDelay;
  }
  
  return delay;
};

// تابع برای بررسی اینکه آیا script باید بارگذاری شود یا نه
export const shouldLoadScript = (scriptName) => {
  const scriptConfig = performanceConfig.scripts[scriptName];
  const connectionQuality = getConnectionQuality();
  
  // در اتصالات خیلی کند، scripts کم اولویت را بارگذاری نکن
  if (connectionQuality === 'slow' && 
      scriptConfig?.priority === 'low' && 
      performanceConfig.device.slowConnection.disableLowPriorityScripts) {
    return false;
  }
  
  return true;
}; 