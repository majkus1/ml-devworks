import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  // Metadane (title, description, canonical, hreflang) zawsze w <head> surowego HTML, dla każdego klienta.
  // Domyślnie Next 15 strumieniuje je do <body> poza wąską listą botów; roboty bez JS (np. GPTBot, ClaudeBot,
  // PerplexityBot) widziały wtedy canonical i hreflang poza <head>. Koszt: brak strumieniowania samych metadanych.
  htmlLimitedBots: /.*/,
  // Dwa layouty główne ((pl) i (en)) — strona 404 dla nieznanych adresów w app/global-not-found.tsx.
  experimental: {
    globalNotFound: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/software-house-krakow",
        destination: "/programista-krakow",
        permanent: true,
      },
      {
        source: "/en/software-house-krakow",
        destination: "/en/software-developer-krakow",
        permanent: true,
      },
    ];
  },
  // Optimize video loading
  async headers() {
    return [
      {
        source: "/:path*.mp4",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
          {
            key: "Accept-Ranges",
            value: "bytes",
          },
        ],
      },
      {
        source: "/favicon.ico",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
          {
            key: "Content-Type",
            value: "image/x-icon",
          },
        ],
      },
    ];
  },
};

export default nextConfig;

