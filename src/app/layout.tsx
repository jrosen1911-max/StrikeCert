import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://strikecert.com"),
  title: {
    default: "StrikeCert — Certificates of Insurance, automated",
    template: "%s • StrikeCert",
  },
  description:
    "StrikeCert ingests contracts, interprets insurance requirements, maps to ACORD fields, and outputs compliant COIs with auditable rationale.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://strikecert.com/",
    title: "StrikeCert — Certificates of Insurance, automated",
    description:
      "Deterministic + AI workflows that map contract requirements to ACORD COIs. Audit logs, RBAC, tenant isolation.",
    siteName: "StrikeCert",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "StrikeCert",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "StrikeCert — Certificates of Insurance, automated",
    description:
      "Contract → ACORD COI with deterministic rules and human-in-the-loop flags.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
