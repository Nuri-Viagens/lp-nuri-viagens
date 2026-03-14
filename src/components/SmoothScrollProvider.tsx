'use client';

import { ReactNode, useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

type SmoothScrollProviderProps = {
    children: ReactNode;
};

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const isTouchDevice = window.matchMedia('(hover: none) and (pointer: coarse)').matches;

        if (isTouchDevice) {
            const onNativeScroll = () => { ScrollTrigger.update(); };
            window.addEventListener('scroll', onNativeScroll, { passive: true });
            const refreshTrigger = window.setTimeout(() => { ScrollTrigger.refresh(); }, 120);
            return () => {
                window.clearTimeout(refreshTrigger);
                window.removeEventListener('scroll', onNativeScroll);
            };
        }

        const lenis = new Lenis({
            autoRaf: false,
            smoothWheel: true,
            syncTouch: false,
            touchMultiplier: 0.95,
            wheelMultiplier: 0.72,
            lerp: 0.06,
            anchors: true,
        });

        const onLenisScroll = () => {
            ScrollTrigger.update();
        };

        const onGsapTick = (time: number) => {
            lenis.raf(time * 1000);
        };

        lenis.on('scroll', onLenisScroll);
        gsap.ticker.add(onGsapTick);
        gsap.ticker.lagSmoothing(0);

        const refreshTrigger = window.setTimeout(() => {
            ScrollTrigger.refresh();
        }, 120);

        return () => {
            window.clearTimeout(refreshTrigger);
            gsap.ticker.remove(onGsapTick);
            lenis.off('scroll', onLenisScroll);
            lenis.destroy();
        };
    }, []);

    return <>{children}</>;
}

export default SmoothScrollProvider;
