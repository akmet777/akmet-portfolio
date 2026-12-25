import "./globals.css";

const title = "Temuulen Norovpel, full-stack and mobile developer";
const description =
  "Portfolio of Temuulen Norovpel, a full-stack and mobile developer and Computer Science student in Budapest, told as a 1930s cartoon.";

export const metadata = {
  metadataBase: new URL("https://akmet-portfolio.vercel.app"),
  title,
  description,
  openGraph: { title, description, type: "website", images: ["/art/share.jpg"] },
  twitter: { card: "summary_large_image" },
};

export const viewport = { themeColor: "#17120f" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
