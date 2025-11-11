import type {Metadata} from "next";
import "./globals.css";

import { Figtree, Poppins } from 'next/font/google';

const figtree = Figtree({ subsets: ['latin'], weight: ['400', '600', '700'] })
const poppins = Poppins({ subsets: ['latin'], weight: ['400', '700'] })

export const metadata: Metadata = {
    title: "Mellow Flow",
    description: "Assignment of Netzet company",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
        {children}
        </html>
    );
}
