import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Lazitos Boutique",
    short_name: "Lazitos",
    description: "Boutique mexicana de accesorios para el cabello de niñas.",
    start_url: "/",
    display: "standalone",
    background_color: "#f5f0ff",
    theme_color: "#f5f0ff",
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
