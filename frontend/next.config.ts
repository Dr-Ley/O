import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  allowedDevOrigins: ["127.0.0.1"],
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "enllttuprsrsivbnvmuo.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/safaris/5-day-kenya-wildlife-safari", destination: "/safaris/5-day-lake-nakuru-naivasha-maasai-mara", statusCode: 301 },
      { source: "/safaris/7-day-kenya-safari", destination: "/safaris", statusCode: 301 },
      { source: "/safaris/10-day-kenya-tanzania-safari", destination: "/safaris/8-day-kenya-tanzania-safari", statusCode: 301 },
      { source: "/safaris/kenya-safari-diani-beach", destination: "/safaris/8-day-nakuru-mara-diani-beach-safari", statusCode: 301 },
      { source: "/safaris/kenya-fly-in-safari", destination: "/fly-in-safaris", statusCode: 301 },
      { source: "/safaris/kenya-photography-safari", destination: "/photography-safaris", statusCode: 301 },
      { source: "/flights", destination: "/fly-in-safaris", statusCode: 301 },
      { source: "/tours", destination: "/safaris", statusCode: 301 },
      { source: "/tours/3-day-masai-mara-safari", destination: "/safaris/3-day-maasai-mara-safari", statusCode: 301 },
      { source: "/tours/3-day-maasai-mara-safari", destination: "/safaris/3-day-maasai-mara-safari", statusCode: 301 },
      { source: "/tours/3-day-amboseli-safari", destination: "/safaris/3-day-amboseli-safari", statusCode: 301 },
      { source: "/tours/8-day-kenya-tanzania-combined", destination: "/safaris/6-day-ngorongoro-serengeti-maasai-mara", statusCode: 301 },
      { source: "/tours/:slug", destination: "/safaris/:slug", statusCode: 301 },
      { source: "/visa", destination: "/travel-information", statusCode: 301 },
      { source: "/seasons", destination: "/travel-information", statusCode: 301 },
      { source: "/beach-holidays", destination: "/kenya-diani-beach", statusCode: 301 },
      { source: "/hotels", destination: "/accommodations", statusCode: 301 },
      { source: "/lodges", destination: "/accommodations", statusCode: 301 },
      { source: "/accommodation", destination: "/accommodations", statusCode: 301 },
      { source: "/kenya", destination: "/destinations", statusCode: 301 },
      { source: "/tanzania", destination: "/destinations", statusCode: 301 },
      {
        source: "/booking",
        has: [
          {
            type: "query",
            key: "tour",
            value: "5-day-lake-nakuru-lake-naivasha-masai-mara-mid-comfort-safari",
          },
        ],
        destination: "/safaris/5-day-lake-nakuru-naivasha-maasai-mara",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
