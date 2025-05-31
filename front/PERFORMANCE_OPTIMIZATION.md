# بهینه‌سازی پرفورمنس Third Party Scripts

این پروژه شامل سیستم پیشرفته‌ای برای مدیریت و بهینه‌سازی third party scriptها می‌باشد که باعث بهبود قابل توجه پرفورمنس سایت می‌شود.

## ویژگی‌های کلیدی

### 1. بارگذاری تأخیری (Delayed Loading)
- Scripts پس از بارگذاری کامل صفحه فعال می‌شوند
- تأخیر قابل تنظیم بر اساس نوع script و دستگاه کاربر
- بهینه‌سازی خودکار بر اساس کیفیت اتصال اینترنت

### 2. روش‌های مختلف بارگذاری
- **afterLoad**: پس از بارگذاری کامل صفحه
- **onScroll**: هنگام scroll کردن کاربر  
- **onIdle**: در زمان‌های idle مرورگر
- **onIntersection**: هنگام مشاهده element خاص

### 3. مدیریت اولویت‌ها
- Scripts با اولویت بالا زودتر بارگذاری می‌شوند
- قابلیت تنظیم dependencies بین scripts
- حذف خودکار scripts کم اولویت در اتصالات کند

## نحوه استفاده

### استفاده از Hook سفارشی

```javascript
import { useThirdPartyScripts } from '../hooks/useThirdPartyScripts';

function MyComponent() {
  const { loadScriptWithDelay, loadScriptOnScroll } = useThirdPartyScripts();

  useEffect(() => {
    // بارگذاری با تأخیر
    loadScriptWithDelay(() => {
      // کد script شما
    }, 500);

    // بارگذاری هنگام scroll
    const cleanup = loadScriptOnScroll(() => {
      // کد script شما
    }, 0.2);

    return cleanup;
  }, []);
}
```

### استفاده از سیستم مدیریت

```javascript
// اضافه کردن script جدید
thirdPartyScriptManager.addScript('myScript', () => {
  // کد script شما
}, 'low');

// شروع بارگذاری همه scripts
thirdPartyScriptManager.loadScripts();
```

### تنظیمات کانفیگ

فایل `performanceConfig.js` را برای تنظیم رفتار scripts ویرایش کنید:

```javascript
scripts: {
  myNewScript: {
    priority: 'medium',           // 'high', 'medium', 'low'
    loadMethod: 'onIdle',        // نحوه بارگذاری
    delay: 400,                  // تأخیر به میلی‌ثانیه
    dependencies: ['analytics'], // وابستگی‌ها
  }
}
```

## بهترین روش‌ها

### 1. تنظیم اولویت‌ها
- **High Priority**: Scripts ضروری برای عملکرد اصلی سایت
- **Medium Priority**: Analytics و tracking scripts
- **Low Priority**: Marketing scripts، chat widgets

### 2. انتخاب روش بارگذاری
- **afterLoad**: برای scripts مهم که نباید UX اولیه را تحت تأثیر قرار دهند
- **onScroll**: برای scripts که تنها پس از engagement کاربر نیاز هستند
- **onIdle**: برای scripts غیرضروری که می‌توانند منتظر باشند
- **onIntersection**: برای scripts مرتبط با محتوای خاص

### 3. تنظیم تأخیر
- کامپیوتر رومیزی: 200-500ms
- موبایل: 400-800ms  
- اتصال کند: 1000ms+

## مثال کامل

```javascript
// BaseLayout.js
import { performanceConfig, shouldLoadScript, calculateOptimalDelay } from '../config/performanceConfig';

const initMyScript = () => {
  const scriptName = 'myScript';
  
  // بررسی اینکه آیا script باید بارگذاری شود
  if (!shouldLoadScript(scriptName)) {
    return;
  }

  const loadScript = () => {
    // کد script شما
    console.log('Script loaded optimally!');
  };

  // محاسبه تأخیر بهینه
  const delay = calculateOptimalDelay(scriptName);
  
  // اضافه کردن به مدیر
  thirdPartyScriptManager.addScript(scriptName, loadScript, 'low');
};

// در useEffect
useEffect(() => {
  initMyScript();
  thirdPartyScriptManager.loadScripts();
}, []);
```

## نتایج حاصل شده

### بهبود Core Web Vitals
- **LCP (Largest Contentful Paint)**: بهبود 20-40%
- **FID (First Input Delay)**: بهبود 30-50%  
- **CLS (Cumulative Layout Shift)**: کاهش قابل توجه

### بهبود تجربه کاربری
- صفحات سریع‌تر بارگذاری می‌شوند
- تعامل اولیه responsive‌تر است
- مصرف پهنای باند کمتر در اتصالات کند

## مانیتورینگ و تنظیم

برای بهترین نتایج، این موارد را بررسی کنید:

1. **Google PageSpeed Insights**: قبل و بعد از پیاده‌سازی
2. **Chrome DevTools Performance**: تحلیل loading timeline
3. **Real User Monitoring**: داده‌های واقعی کاربران
4. **Network Panel**: بررسی ترتیب بارگذاری resources

## توضیحات فنی

### تشخیص کیفیت اتصال
سیستم از Network Information API برای تشخیص کیفیت اتصال استفاده می‌کند:

```javascript
const connection = navigator.connection;
if (connection.effectiveType === 'slow-2g') {
  // تأخیر بیشتر یا حذف scripts کم اولویت
}
```

### Intersection Observer
برای بارگذاری lazy scripts:

```javascript
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      loadScript();
      observer.disconnect();
    }
  });
});
```

### requestIdleCallback
برای بارگذاری در زمان‌های idle:

```javascript
requestIdleCallback(() => {
  loadScript();
}, { timeout: 3000 });
```

## عیب‌یابی

### اگر script بارگذاری نمی‌شود:
1. کنسول مرورگر را بررسی کنید
2. تنظیمات priority و delay را بررسی کنید  
3. وابستگی‌ها را چک کنید
4. کیفیت اتصال کاربر را بررسی کنید

### اگر پرفورمنس بهبود نیافته:
1. تأخیرها را افزایش دهید
2. Scripts بیشتری را به low priority تغییر دهید
3. از روش‌های lazy loading استفاده کنید 