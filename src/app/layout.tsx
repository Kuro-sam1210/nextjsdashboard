import "@/css/style.css";

import { Sidebar } from "@/components/Layouts/sidebar";

import "flatpickr/dist/flatpickr.min.css";
import "jsvectormap/dist/jsvectormap.css";

import { Header } from "@/components/Layouts/header";
import type { Metadata } from "next";
import NextTopLoader from "nextjs-toploader";
import type { PropsWithChildren } from "react";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: {
    template: "%s | SamBuild - Dashboard Kit",
    default: "SamBuild - Dashboard Kit",
  },
  description:
    "Dashboard toolkit with 200+ templates, UI components, and integrations for fast dashboard development.",
};

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Providers>
          <NextTopLoader color="#FF6B35" showSpinner={false} />

          <div className="flex min-h-screen flex-col">
            <div className="flex flex-1">
              <Sidebar />

              <div className="flex-1 bg-gray-2 dark:bg-black">
                <Header />

                <main className="isolate mx-auto w-full max-w-screen-2xl overflow-hidden p-4 md:p-6 2xl:p-10">
                  {children}
                </main>
              </div>
            </div>

            <footer className="bg-gray-1 dark:bg-gray-3 py-4 text-center text-sm text-gray-6 dark:text-gray-4">
              © 2025 SamBuild Dashboard. Built with passion.
            </footer>
          </div>
        </Providers>
      </body>
    </html>
  );
}
