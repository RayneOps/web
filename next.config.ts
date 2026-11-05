import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: false,
  async redirects() {
    return [
      { source: "/products/aeryn-systems", destination: "/aeryn", permanent: true },
      { source: "/products/forgemind", destination: "/aeryn/forgemind", permanent: true },
      { source: "/solutions/ai-agents-agentic-systems", destination: "/solutions/ai-agents-task-automation", permanent: true },
      { source: "/solutions/ai-chatbots-customer-support", destination: "/solutions/customer-enquiry-automation", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
