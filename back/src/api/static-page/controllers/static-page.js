'use strict';
const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::static-page.static-page', ({ strapi }) => ({
  // override متد find
  async find(ctx) {
    // اول اجرای متد اصلی برای گرفتن داده‌ها
    const response = await super.find(ctx);

    // پس از آماده شدن پاسخ، هدر کش را ست کن
    ctx.set('Cache-Control', 'public, max-age=60');

    // برگرداندن پاسخ اصلی
    return response;
  },

  // اگر لازم بود می‌توانید متدهای دیگر را هم override کنید
}));