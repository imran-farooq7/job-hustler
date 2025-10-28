import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { ReactQueryClientProvider } from "@/context/react-query-provider";
import { Toaster } from "sonner";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "500", "700"],
});

export const metadata: Metadata = {
  title: "Job hustler",
  description: "Modern job application tracking tool for job hustlers",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ReactQueryClientProvider>
      <ClerkProvider>
        <html lang="en">
          <body className={`${poppins.variable} antialiased`}>{children}</body>
        </html>
        <Toaster />
      </ClerkProvider>
    </ReactQueryClientProvider>
  );
}
