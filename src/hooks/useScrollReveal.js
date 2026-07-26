import { useEffect } from 'react';

export const useScrollReveal = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Add visible class
            entry.target.classList.add('reveal-visible');
            entry.target.classList.remove('reveal-hidden');
            // We only want the animation to trigger once
            observer.unobserve(entry.target);
          }
        });
      },
      { 
        threshold: 0.1, // Trigger when 10% visible
        rootMargin: '0px 0px -50px 0px' 
      }
    );

    // Initial check and observe
    const elements = document.querySelectorAll('.reveal-hidden');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
};
