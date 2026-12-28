/** @type {import('next').NextConfig} */
const nextConfig = {
  // Exports the whole site to `out/`, which is served by Cloudflare Workers (see wrangler.jsonc).
  // Redirects and headers live in `public/_redirects` and `public/_headers`.
  output: "export",
  images: {
    // Images are resized after the build, by scripts/resize-images.mjs
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    imageSizes: [320],
    deviceSizes: [640, 960, 1440, 1920],
  },
};

export default nextConfig;
