/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
      { protocol: 'https', hostname: 'sparkdigital.agency' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
  async redirects() {
    return [
      { source: '/marita-cardini', destination: '/marita-cardini/index.html', permanent: false },
      { source: '/marita-cardini/', destination: '/marita-cardini/index.html', permanent: false },
      { source: '/jm-tax-solutions', destination: '/jm-tax-solutions/index.html', permanent: false },
      { source: '/jm-tax-solutions/', destination: '/jm-tax-solutions/index.html', permanent: false },
      { source: '/parmegiano', destination: '/parmegiano/index.html', permanent: false },
      { source: '/parmegiano/', destination: '/parmegiano/index.html', permanent: false },
    ];
  },
  // Vista previa para cliente: URL limpia y fuera de buscadores.
  async rewrites() {
    return [{ source: '/boetsch-propiedades', destination: '/boetsch-propiedades/index.html' }];
  },
  async headers() {
    return ['/boetsch-propiedades', '/boetsch-propiedades/:path*'].map((source) => ({
      source,
      headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive, nosnippet, noimageindex' }],
    }));
  },
};

export default nextConfig;
