/** @type {import('next').NextConfig} */
const nextConfig = {
  // 旧サイトのURLからの恒久リダイレクト。
  async redirects() {
    return [
      {
        source: "/sell-dvd",
        destination: "/",
        permanent: true,
      },
      {
        source: "/packing-delivery",
        destination: "/faq",
        permanent: true,
      },
    ];
  },
  // CSPは、GA4・Turnstileを壊すおそれがあるため今回は追加しない。
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
