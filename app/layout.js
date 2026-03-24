import './globals.css';
import LayoutShell from '@/components/LayoutShell';
import { CartProvider } from '@/context/CartContext';

export const metadata = {
  metadataBase: new URL('https://craftharmony.art'),
  title: { default: 'CraftHarmony | Luxury Handmade Marketplace', template: '%s | CraftHarmony' },
  description: 'CraftHarmony is a premium handicraft marketplace where tradition meets timeless craft through pottery, textiles, wall art, and artisan decor.',
  keywords: ['luxury handicrafts','artisan decor','handmade pottery','premium textiles','CraftHarmony'],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body><CartProvider><LayoutShell>{children}</LayoutShell></CartProvider></body>
    </html>
  );
}
