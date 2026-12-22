import type { Metadata } from "next";
import "./globals.css";
const description =
  "Aksh Aggarwal studies Computer Engineering at DTU, researches multimodal learning at VAIL and works as a Forward Deployed Engineer at MyCollegeRoute.";
export const metadata: Metadata = {
  metadataBase: new URL("https://aksh-aggarwal.vercel.app"),
  icons: { icon: "/icon.svg" },
  title: "Aksh Aggarwal | Machine Learning & Computer Vision",
  description,
  openGraph: {
    title: "Aksh Aggarwal",
    description,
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
