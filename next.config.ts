import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Renamed from "Past Projects"; keeps old links and Google's indexed URL working.
      {
        source: "/research/past-projects",
        destination: "/research/example-projects",
        permanent: true,
      },
      // Renamed with their nav labels ("Member roles", "REU students", "Workforce development"); keeps old links and indexed URLs working.
      {
        source: "/membership/catalysts",
        destination: "/membership/member-roles",
        permanent: true,
      },
      {
        source: "/workforce/reu-supplement",
        destination: "/workforce/reu-students",
        permanent: true,
      },
      {
        source: "/workforce/information",
        destination: "/workforce/development",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
