/** @type {import('next').NextConfig} */
const nextConfig = {
  // The old site had separate pages. Keep their links working.
  async redirects() {
    return [
      ["/about", "/#about"],
      ["/projects", "/#work"],
      ["/services", "/#work"],
      ["/contact", "/#contact"],
      ["/terminal", "/"],
    ].map(([source, destination]) => ({ source, destination, permanent: false }));
  },
};

export default nextConfig;
