import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL("https://aksh-aggarwal.vercel.app"),
  icons: { icon: "/icon.svg" },
  title: "Aksh Aggarwal | Machine Learning & Computer Vision",
  description:
    "Computer Engineering student at DTU building with machine learning, computer vision, and interactive systems. Explore projects, experience, and résumé.",
  openGraph: {
    title: "Aksh Aggarwal",
    description:
      "Machine learning, computer vision, and a curiosity for building things.",
    type: "website",
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
