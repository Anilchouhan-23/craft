import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function LayoutShell({ children }) {
  return <div className="min-h-screen bg-cream text-stone-800"><Navbar /><main>{children}</main><Footer /></div>;
}
