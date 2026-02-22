import type { Metadata, Viewport } from "next";
import { Outfit, Inter, Space_Grotesk } from "next/font/google";
import { AppProvider } from "@/context/AppContext";
import "./globals.css";

const outfit = Outfit({
    subsets: ["latin"],
    variable: "--font-outfit",
    display: "swap",
});

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
});

const spaceGrotesk = Space_Grotesk({
    subsets: ["latin"],
    variable: "--font-space-grotesk",
    display: "swap",
});

export const metadata: Metadata = {
    title: "JanSeva — Government Scheme Eligibility",
    description: "Discover government schemes you're eligible for. Quick, smart, and personalized.",
    manifest: "/manifest.json",
    appleWebApp: {
        capable: true,
        statusBarStyle: "black-translucent",
        title: "JanSeva",
    },
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
    viewportFit: "cover",
    themeColor: "#0A1128",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark">
            <body
                className={`${outfit.variable} ${inter.variable} ${spaceGrotesk.variable} font-inter antialiased min-h-dvh overflow-x-hidden`}
            >
                <AppProvider>
                    <main className="min-h-dvh">{children}</main>
                </AppProvider>
            </body>
        </html>
    );
}
