/** @type {import('next').NextConfig} */
const nextConfig = {
  // Exports the whole site to `out/`, which is served by Cloudflare Workers (see wrangler.jsonc).
  // Redirects and headers live in `public/_redirects` and `public/_headers`.
  output: "export",
  images: {
    // There is no server to optimize images on
    unoptimized: true,
  },
};

export default nextConfig;
