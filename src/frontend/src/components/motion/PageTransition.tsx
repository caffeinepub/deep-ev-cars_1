import { useRouterState } from '@tanstack/react-router';
import { type ReactNode, useEffect, useState } from 'react';

interface PageTransitionProps {
  children: ReactNode;
}

export default function PageTransition({ children }: PageTransitionProps) {
  const router = useRouterState();
  const currentPath = router.location.pathname;
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 400);
    return () => clearTimeout(timer);
  }, [currentPath]);

  return (
    <main
      className={`flex-1 transition-all duration-400 ${
        isAnimating ? 'opacity-0 translate-y-5' : 'opacity-100 translate-y-0'
      }`}
      style={{ transitionProperty: 'opacity, transform' }}
    >
      {children}
    </main>
  );
}
