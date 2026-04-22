import './globals.css';
import { Plus_Jakarta_Sans } from 'next/font/google';

const jakarta = Plus_Jakarta_Sans({ 
  subsets: ['latin'], 
  variable: '--font-heading',
  weight: ['400', '500', '600', '700', '800']
});

const jakartaBody = Plus_Jakarta_Sans({ 
  subsets: ['latin'], 
  variable: '--font-body',
  weight: ['400', '500']
});

export const metadata = {
  title: 'Bomax Print | Premium Printing & Packaging Lagos',
  description: 'Lagos premier partner for custom packaging and digital print excellence.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${jakarta.variable} ${jakartaBody.variable} font-sans bg-primary text-accent`}>
        {children}
      </body>
    </html>
  );
}