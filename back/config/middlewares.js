module.exports = [
  'strapi::errors',
  'strapi::security',
  'strapi::cors',
  'strapi::poweredBy',
  'strapi::logger',
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
   // Middleware سفارشی تنظیم کش
   async (ctx, next) => {
    await next();

    // فقط برای مسیرهای API مورد نظر هدر تنظیم گردد
    if (ctx.request.url.startsWith('/api/')) {
      // مقدار کش دلخواه به ثانیه، مثلا 60 ثانیه
      ctx.set('Cache-Control', 'public, max-age=60');
    }
  },
];
 