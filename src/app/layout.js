import { preload } from "react-dom";
import { art } from "../components/art";
import "./globals.css";

const title = "Temuulen Norovpel, full-stack and mobile developer";
const description =
  "Portfolio of Temuulen Norovpel, a full-stack and mobile developer and Computer Science student in Budapest, told as a 1930s cartoon.";

export const metadata = {
  metadataBase: new URL("https://akmet-portfolio.vercel.app"),
  title,
  description,
  openGraph: { title, description, type: "website", images: ["/share.jpg"] },
  twitter: { card: "summary_large_image" },
};

export const viewport = { themeColor: "#17120f" };

export default function RootLayout({ children }) {
  // What the first screen needs, asked for before the script arrives.
  preload(art("sipu-power.webp"), { as: "image", fetchPriority: "high" });
  for (const font of ["chango-latin-400", "alegreya-sans-latin-400", "alegreya-sans-latin-700"]) {
    preload(`/fonts/${font}-normal.woff2`, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  }
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
