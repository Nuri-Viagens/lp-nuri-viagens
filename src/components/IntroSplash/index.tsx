'use client';

import styled from '@emotion/styled';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useRef, useState } from 'react';

type IntroFrame = {
    id: string;
    backgroundColor: string;
    logoSrc: string;
    logoAlt: string;
};

const INTRO_FRAMES: IntroFrame[] = [
    {
        id: 'pink-black',
        backgroundColor: '#ffffff',
        logoSrc: '/logo-nuri-viagens-pink.svg',
        logoAlt: 'Logo Nuri Viagens pink',
    },
    {
        id: 'pink-white',
        backgroundColor: '#E087AB',
        logoSrc: '/logo-nuri-viagens-white.svg',
        logoAlt: 'Logo Nuri Viagens branca',
    },
];

const FRAME_DURATION_MS = 600;
const INTRO_TOTAL_DURATION_MS = INTRO_FRAMES.length * FRAME_DURATION_MS;

const IntroOverlay = styled(motion.div)`
    position: fixed;
    inset: 0;
    z-index: 999;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: auto;

    .intro__logo-shell {
        width: min(68vw, 120px);
        display: flex;
        align-items: center;
        justify-content: center;

        @media (max-width: 768px) {
            width: min(74vw, 120px);
        }
    }

    .intro__logo {
        width: 100%;
        height: auto;
        object-fit: contain;
        object-position: center;
    }
`;

export function IntroSplash() {
    const [isVisible, setIsVisible] = useState(true);
    const [frameIndex, setFrameIndex] = useState(0);
    const scrollYRef = useRef(0);

    useEffect(() => {
        scrollYRef.current = window.scrollY;
        document.body.style.position = 'fixed';
        document.body.style.top = `-${scrollYRef.current}px`;
        document.body.style.width = '100%';
        document.body.style.overflow = 'hidden';

        const unlock = () => {
            document.body.style.position = '';
            document.body.style.top = '';
            document.body.style.width = '';
            document.body.style.overflow = '';
            window.scrollTo(0, scrollYRef.current);
        };

        const frameInterval = window.setInterval(() => {
            setFrameIndex((previousIndex) => {
                if (previousIndex >= INTRO_FRAMES.length - 1) {
                    return previousIndex;
                }

                return previousIndex + 1;
            });
        }, FRAME_DURATION_MS);

        const hideTimeout = window.setTimeout(() => {
            setIsVisible(false);
            unlock();
        }, INTRO_TOTAL_DURATION_MS);

        return () => {
            window.clearInterval(frameInterval);
            window.clearTimeout(hideTimeout);
            unlock();
        };
    }, []);

    const currentFrame = useMemo(() => INTRO_FRAMES[frameIndex] ?? INTRO_FRAMES[INTRO_FRAMES.length - 1], [frameIndex]);

    return (
        <AnimatePresence>
            {isVisible ? (
                <IntroOverlay
                    key="nuri-intro-overlay"
                    initial={{ opacity: 1 }}
                    animate={{
                        opacity: 1,
                        backgroundColor: currentFrame.backgroundColor,
                    }}
                    exit={{
                        opacity: 0,
                        transition: {
                            duration: 0.34,
                            ease: [0.22, 1, 0.36, 1],
                        },
                    }}
                    transition={{
                        backgroundColor: {
                            duration: 0.42,
                            ease: [0.22, 1, 0.36, 1],
                        },
                    }}
                    aria-hidden="true"
                >
                    <div className="intro__logo-shell">
                        <motion.img
                            key={currentFrame.id}
                            src={currentFrame.logoSrc}
                            alt={currentFrame.logoAlt}
                            className="intro__logo"
                            initial={{ opacity: 0, scale: 0.9, filter: 'blur(6px)' }}
                            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                            exit={{ opacity: 0, scale: 1.04, filter: 'blur(4px)' }}
                            transition={{
                                duration: 0.38,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                        />
                    </div>
                </IntroOverlay>
            ) : null}
        </AnimatePresence>
    );
}

export default IntroSplash;
