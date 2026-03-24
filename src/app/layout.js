import { Geist_Mono } from 'next/font/google';
import './globals.css';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
});

export const metadata = {
  title: 'Sabeen — Web Developer',
  description: 'Portfolio of Sabeen, a passionate web developer.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistMono.variable} font-mono antialiased`}>
        <ScrollProgress />
        <Navbar />
        {children}
      </body>
    </html>
  );
}