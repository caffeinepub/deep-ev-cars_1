import { Outlet } from '@tanstack/react-router';
import Navbar from '../navigation/Navbar';
import Footer from './Footer';
import PageTransition from '../motion/PageTransition';

export default function SiteLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <PageTransition>
        <Outlet />
      </PageTransition>
      <Footer />
    </div>
  );
}
