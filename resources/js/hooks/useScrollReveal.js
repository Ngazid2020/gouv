import { useEffect } from 'react';

/**
 * Observe tous les éléments [data-reveal] de la page et leur ajoute
 * data-visible dès qu'ils entrent dans le viewport.
 * Supporte data-delay="1|2|3|4" pour le stagger.
 * Respecte prefers-reduced-motion.
 */
export function useScrollReveal() {
    useEffect(() => {
        if (typeof window === 'undefined') return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            // Rendre tout visible immédiatement
            document.querySelectorAll('[data-reveal]').forEach(el => {
                el.setAttribute('data-visible', '');
            });
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.setAttribute('data-visible', '');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.07, rootMargin: '0px 0px -28px 0px' }
        );

        // Léger délai pour laisser le DOM se stabiliser après la navigation Inertia
        const timer = setTimeout(() => {
            document.querySelectorAll('[data-reveal]').forEach(el => {
                el.removeAttribute('data-visible');
                observer.observe(el);
            });
        }, 60);

        return () => {
            clearTimeout(timer);
            observer.disconnect();
        };
    });
}
