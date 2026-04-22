import { Montserrat } from 'next/font/google';
import "./globals.css";

const montserrat = Montserrat({ 
  subsets: ['latin'], 
  variable: '--font-heading',
  weight: ['300', '400', '500', '700', '900']
});

export const metadata = {
  title: "Bomax Print | High-End Custom Packaging Lagos",
  description: "Lagos' premier destination for precision digital printing and custom packaging solutions.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${montserrat.variable} ${montserrat.variable} font-sans bg-primary text-white`}>
        {children}
      </body>
    </html>
  );
}