import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { EngineeringHeader } from './EngineeringHeader';
import { BlueprintFooter } from './BlueprintFooter';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F2F4F7] text-[#191E26]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#3156D8] focus:text-white focus:px-4 focus:py-2 focus:text-sm"
      >
        Skip to main content
      </a>

      <EngineeringHeader />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <BlueprintFooter />
    </div>
  );
}
