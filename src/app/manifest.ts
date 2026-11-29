import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FocusX: Study Focus App",
    short_name: "FocusX",
    description: "Block Reels, Shorts and distracting apps while you study.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a1a12",
    theme_color: "#0a1a12",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
