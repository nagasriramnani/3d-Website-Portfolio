import { useEffect, useRef, memo } from 'react';

/**
 * UnicornHeroBackground — WebGL scene via vanilla SDK initialization.
 * Uses UnicornStudio.addScene() for reliable rendering.
 */

const SDK_URL = 'https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v2.0.5/dist/unicornStudio.umd.js';
const PROJECT_ID = 'vgntVLUqr1vazGjeCHMU';

function loadScript(src: string): Promise<void> {
    return new Promise((resolve, reject) => {
        if (document.querySelector(`script[src="${src}"]`)) {
            resolve();
            return;
        }
        const script = document.createElement('script');
        script.src = src;
        script.async = true;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error(`Failed to load ${src}`));
        document.head.appendChild(script);
    });
}

function UnicornHeroBackgroundInner() {
    const containerRef = useRef<HTMLDivElement>(null);
    const sceneRef = useRef<any>(null);

    useEffect(() => {
        let mounted = true;

        async function init() {
            try {
                await loadScript(SDK_URL);

                const US = (window as any).UnicornStudio;
                if (!US || !containerRef.current || !mounted) return;

                const scene = await US.addScene({
                    elementId: 'unicorn-bg',
                    projectId: PROJECT_ID,
                    scale: 1,
                    dpi: 1.5,
                    fps: 60,
                    lazyLoad: false,
                    production: true,
                });

                if (mounted) {
                    sceneRef.current = scene;
                }

                // Aggressively remove any watermark/badge the SDK injects
                const removeWatermarks = () => {
                    const container = containerRef.current;
                    if (!container) return;
                    container.querySelectorAll('a[href*="unicorn"], div[class*="badge"], div[class*="watermark"]').forEach(el => el.remove());
                    document.querySelectorAll('a[href*="unicorn.studio"], div[style*="unicorn"]').forEach(el => el.remove());
                };
                removeWatermarks();
                const observer = new MutationObserver(removeWatermarks);
                observer.observe(document.body, { childList: true, subtree: true });
                setTimeout(() => observer.disconnect(), 10000);
            } catch (err) {
                console.warn('[UnicornHeroBackground] Init failed:', err);
            }
        }

        init();

        return () => {
            mounted = false;
            if (sceneRef.current?.destroy) {
                sceneRef.current.destroy();
            }
        };
    }, []);

    return (
        <div className="absolute inset-0 z-0 overflow-hidden">
            <div
                id="unicorn-bg"
                ref={containerRef}
                style={{ width: '100%', height: '100%' }}
            />
        </div>
    );
}

const UnicornHeroBackground = memo(UnicornHeroBackgroundInner);
export default UnicornHeroBackground;
