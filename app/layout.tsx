import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Syamsa Dev - Fullstack Web Developer",
    description: "Portfolio Syamsa Dev - Fullstack Web Developer",
    icons: {
        icon: "/logo-web.png",
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="id">
            <body>{children}</body>
        </html>
    );
}