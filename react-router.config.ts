import type { Config } from "@react-router/dev/config";

export default {
  // Enable SSR for better performance and SEO
  ssr: true,
  
  // Prerender the home page for instant loading
  async prerender() {
    return ["/"];
  },
  
  // Optimize bundle splitting
  future: {
    unstable_optimizeDeps: true,
  },
} satisfies Config;
