import { Montserrat } from 'next/font/google';
import './globals.css';

const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-body' });
const montserratHeading = Montserrat({ 
  subsets: ['latin'], 
  weight: ['700', '900'],
  variable: '--font-heading' 
});

export const metadata = {
  title: 'Bomax Print | Precision in Every Print',
  description: 'Lagos premier destination for smart printing, high-end packaging, and digital branding solutions.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${montserrat.variable} ${montserratHeading.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}