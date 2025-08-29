module.exports = ({ env }) => ({
  seo: {
    enabled: true,
  },
  ckeditor: {
    enabled: true, // فعال باشه
    // resolve رو فقط وقتی لازم داری، NPM خودش مسیر رو می‌شناسه
    // resolve: "@ckeditor/strapi-plugin-ckeditor", 
  },
  upload: {
    config: {
      providerOptions: {
        localServer: {
          maxage: 300000,
        },
      },
    },
  },
});
