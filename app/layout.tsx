import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, Space_Grotesk } from "next/font/google";
import { StoreProvider } from "@/components/store-provider";
import { AuthProvider } from "@/components/auth/auth-provider";
import { Navbar } from "@/components/navbar";
import { PageLoader } from "@/components/page-loader";
import { SiteFooter } from "@/components/footer/site-footer";
import "./globals.css";

const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", weight: ["500", "600", "700"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  style: "italic",
  weight: ["500"],
});

export const metadata: Metadata = {
  title: "OFFRACK | Beyond the Ordinary. Outside the Rack.",
  description:
    "OFFRACK is a fashion publication that sells what it photographs: small runs, loud ideas and styled looks for women, men and everyone in between.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${space.variable} ${inter.variable} ${cormorant.variable} bg-background antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <AuthProvider>
          <StoreProvider>
            <PageLoader />
            <Navbar />
            {children}
            <SiteFooter />
          </StoreProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
