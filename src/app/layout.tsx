import React from 'react';
import type { Metadata, Viewport } from 'next';
import { DM_Sans, Fraunces } from 'next/font/google';
import siteContent from '@/data/siteContent.json';
import { getYearsBehindChair } from '@/lib/dates';
import '../styles/tailwind.css';

const dmSans = DM_Sans({
	subsets: ['latin'],
	weight: ['400', '500', '600', '700'],
	variable: '--font-dm-sans',
	display: 'swap',
});

const fraunces = Fraunces({
	subsets: ['latin'],
	weight: ['400', '500', '600'],
	variable: '--font-fraunces',
	display: 'swap',
});

export const viewport: Viewport = {
	width: 'device-width',
	initialScale: 1,
};

const title = 'Hair by Renee Klein | Hair Stylist & Colorist in Porto';

// A function rather than a constant, so the years of experience stay current when the page
// is regenerated (see `revalidate` in page.tsx)
export function generateMetadata(): Metadata {
	const description = `Balayage, lived-in color and precision cuts in Porto, Portugal, by an English-speaking American stylist with ${getYearsBehindChair()} years of experience. Book online.`;

	return {
		metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
		title,
		description,
		alternates: { canonical: '/' },
		openGraph: {
			title,
			description,
			siteName: siteContent.site.name,
			url: '/',
			type: 'website',
			locale: 'en_US',
			images: [
				{
					url: '/assets/images/socialShare-trio-1200x630.jpg',
					width: 1200,
					height: 630,
					alt: 'Renee Klein smiling among plants in her Porto studio, between photos of a styling chair and three wash sinks',
				},
			],
		},
		twitter: {
			card: 'summary_large_image',
		},
		icons: {
			icon: [
				{ url: '/assets/icons/favicon.ico', type: 'image/x-icon' },
				{ url: '/assets/icons/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
			],
			apple: '/assets/icons/apple-touch-icon.png',
		},
	};
}


export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" className={`${dmSans.variable} ${fraunces.variable}`}>
			<body className={dmSans.className}>
				{children}
				{process.env.NODE_ENV === 'production' && (
					<script defer src="https://umami.sarumino.com/script.js" data-website-id="48b40686-29e9-4cb4-b70f-4750b95dbd72"></script>
				)}
			</body>
		</html>
	);
}
