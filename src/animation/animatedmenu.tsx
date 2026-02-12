'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function AnimatedMenu({ children }: { children: React.ReactNode }) {
  const menuRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!menuRef.current) return;

    // Animate menu items
    const menuItems = menuRef.current.querySelectorAll('li');
    
    gsap.from(menuItems, {
      opacity: 0,
      y: -20,
      duration: 0.5,
      stagger: 0.1,
      ease: 'power3.out',
    });

    // Add hover animations
    menuItems.forEach((item) => {
      const link = item.querySelector('a');
      if (!link) return;

      link.addEventListener('mouseenter', () => {
        gsap.to(item, {
          y: -3,
          duration: 0.3,
          ease: 'power2.out',
        });
      });

      link.addEventListener('mouseleave', () => {
        gsap.to(item, {
          y: 0,
          duration: 0.3,
          ease: 'power2.out',
        });
      });
    });
  }, []);

  return <ul ref={menuRef} className="flex gap-8">{children}</ul>;
}