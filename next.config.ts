import type { NextConfig } from "next";

if (typeof globalThis !== 'undefined') {
  Object.defineProperty(globalThis, 'localStorage', {
    value: {
      getItem: () => null,
      setItem: () => {},
      removeItem: () => {},
      clear: () => {}
    },
    writable: true,
    configurable: true
  });
}

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
