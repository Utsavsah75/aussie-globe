import 'styles/globals.css';
import Header from '../components/sections/Header';
import Footer from '../components/sections/Footer';

export const metadata = {
  title: 'Aussie Globe',
  description: 'Your app description',
  icons: {
    icon: '/icons/logo.svg', 
    shortcut: '/icons/logo.svg',
    apple: '/icons/logo.svg',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 hide-scrollbar">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
