import './globals.css';
import { Rubik } from 'next/font/google';
import Header from '../components/Header';
import Footer from '../components/Footer';

const rubik = Rubik({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://www.globalgroupofeducation.com'),
  title: {
    default: 'Global Group of Education | Study Abroad Consultants',
    template: '%s | Global Group of Education',
  },
  description: 'British Council certified study abroad consultants helping students get admissions in UK, USA, Canada, Australia, Europe & UAE. Free consultation available.',
  keywords: ['study abroad', 'study in UK', 'study in Canada', 'study in Australia', 'study in USA', 'student visa', 'university admissions', 'scholarship', 'global group of education', 'study abroad consultants pakistan'],
  authors: [{ name: 'Global Group of Education' }],
  creator: 'Global Group of Education',
  publisher: 'Global Group of Education',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: 'https://www.globalgroupofeducation.com',
    siteName: 'Global Group of Education',
    title: 'Global Group of Education | Study Abroad Consultants',
    description: 'British Council certified study abroad consultants helping students get admissions in UK, USA, Canada, Australia, Europe & UAE.',
    images: [{ url: '/assets/images/contact-us-page-image.jpg', width: 1200, height: 630, alt: 'Global Group of Education' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Global Group of Education | Study Abroad Consultants',
    description: 'British Council certified study abroad consultants helping students get admissions in UK, USA, Canada, Australia, Europe & UAE.',
    images: ['/assets/images/contact-us-page-image.jpg'],
  },
  icons: {
    icon: '/assets/images/bgremoveicon.png',
    apple: '/assets/images/bgremoveicon.png',
  },
  verification: {
    google: '',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={rubik.className}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />

      </body>
    </html>
  );
}

