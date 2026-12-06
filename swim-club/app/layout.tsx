import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Outfit } from "next/font/google";
import { EnrollmentProvider } from "@/components/EnrollmentProvider";
import { ToastProvider } from "@/components/ConfirmationToast";
import "./styles/tokens.css";
import "./styles/bundle.css";
import "./styles/app.css";

const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"], weight: ["300", "400", "500", "600", "700"] });
const bebas = Bebas_Neue({ variable: "--font-bebas", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  title: "Swim Club — Enroll your kids",
  description: "Sign your children up for swim class in about two minutes.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#2b7a97",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${bebas.variable}`}>
      <body>
        <EnrollmentProvider>
          <ToastProvider>
            <div className="app">{children}</div>
          </ToastProvider>
        </EnrollmentProvider>
      </body>
    </html>
  );
}
