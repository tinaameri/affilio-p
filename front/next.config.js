/** @type {import('next').NextConfig} */
// const nextConfig = {
//   // basePath:'/docs',
//   // basePath: process.env.NEXT_PUBLIC_STAGE === 'true' ? process.env.NEXT_PUBLIC_BASE_URL_STAGE : '',
//   // experimental: {
//   //   publicDirectory: true,
//   //   appDir: true,
//   // },
//   //reactStrictMode: true,

// }

// module.exports = nextConfig

const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

const nextConfig={
  webpack: (config, { isServer }) => {
    if (isServer) {
      config.module.rules.push({
        sideEffects: false,
        test: /\.(jsx?|tsx?)$/,
      });
    }
    return config;
  },
  output: 'standalone',
  images: {
    unoptimized: true
    // loader: 'custom',
    // loaderFile: './staticloader.js',
  },

  sassOptions: {
    prependData: `@import "@/styles/_mantine.scss";`,
  },
  // async redirects() {
  //   return [
  //     {
  //       source: '',
  //       destination: ``,
  //       permanent: true,
  //     }
  //   ]
  // },

}

// Injected content via Sentry wizard below

const { withSentryConfig } = require("@sentry/nextjs");

module.exports = withSentryConfig(
  nextConfig,
  {
    // For all available options, see:
    // https://github.com/getsentry/sentry-webpack-plugin#options

    org: "sentry",
    project: "affilio-front",
    url: "https://clog.affilio.ir/",

    // Only print logs for uploading source maps in CI
    silent: true,

    // For all available options, see:
    // https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

    // Upload a larger set of source maps for prettier stack traces (increases build time)
    widenClientFileUpload: true,

    // Uncomment to route browser requests to Sentry through a Next.js rewrite to circumvent ad-blockers.
    // This can increase your server load as well as your hosting bill.
    // Note: Check that the configured route will not match with your Next.js middleware, otherwise reporting of client-
    // side errors will fail.
    // tunnelRoute: "/monitoring",

    // Hides source maps from generated client bundles
    hideSourceMaps: true,

    // Automatically tree-shake Sentry logger statements to reduce bundle size
    disableLogger: true,

    // Enables automatic instrumentation of Vercel Cron Monitors. (Does not yet work with App Router route handlers.)
    // See the following for more information:
    // https://docs.sentry.io/product/crons/
    // https://vercel.com/docs/cron-jobs
    automaticVercelMonitors: true,
  }
);
