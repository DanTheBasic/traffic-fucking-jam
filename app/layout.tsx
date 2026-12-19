import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/frontend/globals.css";

export const metadata: Metadata = {
  title: "Traffic Jams",
  description: "ระบบรายงานสถานะจราจรสำหรับบุคลากรในโรงเรียน",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
