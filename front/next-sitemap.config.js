/** @type {import('next-sitemap').IConfig} */



// module.exports = {
//   siteUrl: process.env.SITE_URL || 'https://affilio.ir',
//   generateRobotsTxt: true, // (optional)
//   outDir:"./out"
// };

const { requestPosts } = require('./src/api/query/blogPosts');

module.exports = {
  siteUrl: process.env.SITE_URL,
  changefreq: 'daily',
  priority: 0.7,
  sitemapSize: 5000,
  generateRobotsTxt: true,
  //outDir: './out',
  exclude: ['/admin', '/api/admin'],
  //Default transformation function
  async generateRoutes() {
    const getSlug = (title) => {
      if (title) {
        return title.replace(/ /g, '_');
      }
    };

    try {
      const response = await requestPosts({});
      const posts = response?.blogPosts?.data || [];
      const routes = [];
      console.log('Fetched posts data:', posts);

      // Generate routes based on posts data
      posts.forEach((post) => {
        const slug = getSlug(post?.attributes?.slug);
        routes.push({
          route: `/blog/post/${slug}`,
          // Add any additional properties like lastmod, changefreq, priority, etc.
        });
      });
      return routes;
    } catch (error) {
      console.error('Error fetching posts data:', error);
      return [];
    }
  },

  transform: async (config, path) => {
    return {
      loc: path, // => this will be exported as http(s)://<config.siteUrl>/<path>
      changefreq: config.changefreq,
      priority: config.priority,
      lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
      alternateRefs: config.alternateRefs ?? [],
    };
  },
  additionalPaths: async (config) => [
    await config.transform(config, '/additional-page'),
  ],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
      },
      {
        userAgent: 'black-listed-bot',
        disallow: ['/api/admin', '/admin'],
      },
    ],
    // additionalSitemaps: [
    //   'https://affilio.ir/my-custom-sitemap-1.xml',

    // ],
  },
};
