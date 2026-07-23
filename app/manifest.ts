import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Lazitos Boutique",
    short_name: "Lazitos",
    description: "Boutique mexicana de accesorios para el cabello de niñas.",
    start_url: "/",
    display: "standalone",
    background_color: "#fffaf6",
    theme_color: "#fffaf6",
    lang: "es-MX",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}

