// Performance metrics configuration
export const performanceConfig = {
  // Target metrics for PageSpeed Insights 95+
  targetMetrics: {
    FCP: 1.8, // First Contentful Paint (seconds)
    LCP: 2.5, // Largest Contentful Paint (seconds)
    FID: 100, // First Input Delay (milliseconds)
    CLS: 0.1, // Cumulative Layout Shift
    TTFB: 0.8, // Time to First Byte (seconds)
  },

  // Resource hints
  resourceHints: {
    preconnect: [
      'https://fonts.googleapis.com',
      'https://fonts.gstatic.com',
      'https://api.fontshare.com',
    ],
    prefetch: [],
  },

  // Image optimization
  imageOptimization: {
    formats: ['webp', 'avif'],
    quality: 85,
    lazy: true,
  },

  // Code splitting thresholds
  codeSplitting: {
    maxInitialRequests: 3,
    maxAsyncRequests: 5,
    minSize: 20000,
  },
};

// Web Vitals reporting (optional)
export function reportWebVitals(metric: any) {
  if (typeof window !== 'undefined' && process.env.NODE_ENV === 'production') {
    // Send to analytics
    console.log(metric);
  }
}
