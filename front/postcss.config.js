// postcss.config.js
module.exports = {
    plugins: {
      // پلاگین بدون تنظیمات
      'postcss-flexbugs-fixes': {},
  
      // پلاگین با تنظیمات
      'postcss-preset-env': {
        autoprefixer: { flexbox: 'no-2009' },
        stage: 3,
        features: { 'custom-properties': false },
      },
  
      // فقط در production پیکربندی cssnano رو اضافه کن
      ...(process.env.NODE_ENV === 'production'
        ? {
            'cssnano': {
              preset: ['default', {
                discardComments: { removeAll: true },
                normalizeWhitespace: true,
              }],
            },
          }
        : {}),
    },
  };
  