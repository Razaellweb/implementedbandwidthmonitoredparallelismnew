import type { Metadata } from "next";
import "./globals.css";
import VisualEditsMessenger from "../visual-edits/VisualEditsMessenger";
import ErrorReporter from "@/components/ErrorReporter";
import Script from "next/script";

export const metadata: Metadata = {
  title: "metrixx — precise usage-based billing for SaaS, AI, and API businesses",
  description:
    "metrixx is a modern, scalable platform for usage-based billing and entitlement management. it provides real-time metering apis, dynamic pricing, stripe integration, developer sdks, and intuitive dashboards to help you monetize consumption effortlessly.",
  openGraph: {
    title: "metrixx — precise usage-based billing",
    description:
      "Real-time metering, dynamic pricing, Stripe integration, entitlement checks, and developer SDKs.",
    type: "website",
    url: "https://metrixx.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "metrixx — precise usage-based billing",
    description:
      "Real-time metering, dynamic pricing, Stripe integration, entitlement checks, and developer SDKs.",
  },
  metadataBase: new URL("https://metrixx.app"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ErrorReporter />
        {/* Initialize theme before hydration to avoid flash and ensure .dark class matches preference */}
        <Script id="init-theme" strategy="beforeInteractive">
          {`(function(){try{var t=localStorage.getItem('theme');if(t==='dark'){document.documentElement.classList.add('dark');}else if(t==='light'){document.documentElement.classList.remove('dark');}else if(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches){document.documentElement.classList.add('dark');} }catch(e){} })()`}
        </Script>
        <Script
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts//route-messenger.js"
          strategy="afterInteractive"
          data-target-origin="*"
          data-message-type="ROUTE_CHANGE"
          data-include-search-params="true"
          data-only-in-iframe="true"
          data-debug="true"
          data-custom-data='{"appName": "metrixx", "version": "1.0.0"}'
        />
        {children}
        <VisualEditsMessenger />
      </body>
    </html>
  );
}
