import type { MetadataRoute } from "next";

// Web app manifest -> served at /manifest.webmanifest (makes the app installable)
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Numerate Stocks · Gain & tax calculator",
    short_name: "Numerate",
    description: "Estimate stock profit, tax payable and effective gain after tax.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
