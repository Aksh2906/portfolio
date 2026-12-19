import type { Metadata } from "next";
import { CURRENT_ROLE } from "@/lib/data";
import "./globals.css";
const description = `Aksh Aggarwal is a ${CURRENT_ROLE.role} at the ${CURRENT_ROLE.company} and a Computer Engineering student at DTU. Explore his research and projects.`;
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
