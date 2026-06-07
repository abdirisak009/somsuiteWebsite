import { ReactNode } from 'react';
import Navigation from './Navigation';
import Footer from './Footer';
import { SupportChat } from './SupportChat';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="marketing-page min-h-screen text-foreground">
      <Navigation />
      <main className="site-main-offset relative z-0">
        {children}
      </main>
      <Footer />
      <SupportChat />
    </div>
  );
};

export default Layout;