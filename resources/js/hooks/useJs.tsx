import { useEffect } from 'react';

const useJs = (scripts: string[]) => {
    useEffect(() => {
        const loadedScripts: HTMLScriptElement[] = [];

        const loadScript = (src: string): Promise<HTMLScriptElement> => {
            return new Promise((resolve, reject) => {
                // prevent duplicate loads
                if (document.querySelector(`script[src="${src}"]`)) {
                    resolve(document.querySelector(`script[src="${src}"]`) as HTMLScriptElement);
                    return;
                }
                const script: HTMLScriptElement = document.createElement('script');
                script.src = src;
                script.async = false;
                script.onload = () => resolve(script);
                script.onerror = () => reject(new Error(`Failed to load ${src}`));
                document.body.appendChild(script);
                loadedScripts.push(script);
            });
        };

        (async () => {
            try {
                for (const script of scripts) {
                    await loadScript(script);
                }
            } catch (e) {
                console.error(e);
            }
        })();

        return () => {
            loadedScripts.forEach((s) => {
                if (s && s.parentNode) s.parentNode.removeChild(s);
            });
        };
    }, []);
};

export default useJs;
