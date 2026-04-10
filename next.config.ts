import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "assets.coingecko.com"  },
      { protocol: "https", hostname: "coin-images.coingecko.com"  },

    ],
  },
};


// https://coin-images.coingecko.com/coins/images/1/large/bitcoin.png?1696501400
export default nextConfig;
