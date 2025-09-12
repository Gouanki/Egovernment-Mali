import { useEffect } from 'react';

const useCss = (styles: string[]) => {
    useEffect(() => {
        const loadedLinks: HTMLLinkElement[] = [];

        // Load CSS files
        const loadStyle = (href: string) => {
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = href;
            document.head.appendChild(link);
            loadedLinks.push(link);
        };

        try {
            for (const style of styles) {
                loadStyle(style);
            }
        } catch (e) {
            console.error(e);
        }

        return () => {
            loadedLinks.forEach((l) => l.parentNode?.removeChild(l));
        };
    }, [styles]);
};

export default useCss;
