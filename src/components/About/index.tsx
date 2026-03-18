'use client';

import Image from 'next/image';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import styled from '@emotion/styled';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import Text from '../Text';
import { ArrowUpRightIcon } from '@phosphor-icons/react';
import { revealFade, revealSoft, revealUp, sectionStagger, viewportReveal } from '../animationPresets';
import { openWhatsApp } from '@/utils/whatsapp';

/* ─── tipos internos ─── */
type TracePath = {
    id: number;
    d: string;
};

type TraceAnchor = {
    x: number;
    y: number;
};

type TraceTarget = {
    centerX: number;
    centerY: number;
    edgeX: number;
    edgeY: number;
};

/* ─── ancoras das linhas tracejadas ─── */
const TRACE_ANCHORS_DESKTOP: TraceAnchor[] = [
    { x: 0.5, y: 0.54 },
    { x: 0.25, y: 0.15 },
    { x: 0.50, y: 0.45 },
    { x: 0.77, y: 0.43 },
];

const TRACE_ANCHORS_MOBILE: TraceAnchor[] = [
    { x: 0.48, y: 0.56 },
    { x: 0.66, y: 0.28 },
    { x: 0.33, y: 0.29 },
    { x: 0.75, y: 0.56 },
];

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

const getCardTargetPoint = (
    cardRect: DOMRect,
    sectionRect: DOMRect,
    startX: number,
    startY: number
): TraceTarget => {
    const centerX = cardRect.left + cardRect.width / 2 - sectionRect.left;
    const centerY = cardRect.top + cardRect.height / 2 - sectionRect.top;
    const deltaX = centerX - startX;
    const deltaY = centerY - startY;

    if (deltaX === 0 && deltaY === 0) {
        return { centerX, centerY, edgeX: centerX, edgeY: centerY };
    }

    const halfWidth = cardRect.width / 2;
    const halfHeight = cardRect.height / 2;
    const scaleX = deltaX === 0 ? Number.POSITIVE_INFINITY : halfWidth / Math.abs(deltaX);
    const scaleY = deltaY === 0 ? Number.POSITIVE_INFINITY : halfHeight / Math.abs(deltaY);
    const scale = Math.min(scaleX, scaleY);

    return {
        centerX,
        centerY,
        edgeX: centerX - deltaX * scale,
        edgeY: centerY - deltaY * scale,
    };
};

/* ─── equipe ─── */
const TEAM_MEMBERS = [
    { id: 1, name: 'Carol Cadete', role: 'CEO & Fundadora', image: '/carol-cadete.png' },
    { id: 2, name: 'Juliana Côrtes', role: 'Coordenadora de Viagens', image: '/juliana.png' },
    { id: 3, name: 'Sheila Goulart', role: 'Diretora Comercial', image: '/sheila-goulart.png' },
    { id: 4, name: 'Rayane Isidio', role: 'COO & Diretora de Operações', image: '/rayane-isidio.png' },
];

/* ─── styled ─── */
const AboutContainer = styled.section`
    width: 100%;
    padding: 210px 48px 48px 48px;
    display: flex;
    justify-content: center;
    align-items: center;
    max-width: 1920px;
    margin: 0 auto;
    position: relative;
    flex-direction: column;
    isolation: isolate;
    scroll-margin-top: calc(var(--header-height, 84px) + 20px);

    @media (max-width: 768px) {
        padding: 248px 24px 24px 24px;
    }

    & .about__text-bg {
        text-align: center;
        justify-content: center;
        white-space: nowrap;
        position: absolute;
        left: 50%;
        top: 40%;
        transform: translate(-50%, -50%);
        z-index: 1;

        @media (max-width: 768px) {
            top: 40%;
        }

        &-title {
            font-size: 248px;
            color: var(--color-gray-light);
            opacity: 0.15;

            @media (max-width: 768px) {
                font-size: 72px;
            }
        }
    }

    & .about__traces {
        position: absolute;
        inset: 0;
        pointer-events: none;
        z-index: 0;

        &-svg {
            width: 100%;
            height: 100%;
            overflow: visible;
        }

        &-path {
            fill: none;
            stroke: var(--color-line-dark);
            stroke-width: 1;
            stroke-dasharray: 8 8;
            stroke-linecap: round;
            opacity: 0.65;
        }
    }

    & .about__image-bg {
        position: relative;
        width: 60%;
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 2;

        &::before {
            content: '';
            width: 100%;
            height: 300px;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            position: absolute;
            background: linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(251, 251, 251, 1) 100%);

            @media (max-width: 768px) {
                height: 200px;
            }
        }

        &::after {
            content: '';
            width: 100%;
            height: 300px;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            position: absolute;
            background: linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(251, 251, 251, 1) 100%);

            @media (max-width: 768px) {
                height: 200px;
            }
        }

        @media (max-width: 768px) {
            width: 100%;
        }

        & > img {
            width: 100%;
            height: auto;
            object-fit: contain;
            object-position: center;
        }

        & .desktop-image { display: block; }
        & .mobile-image  { display: none;  }

        @media (max-width: 768px) {
            & .desktop-image { display: none;  }
            & .mobile-image  { display: block; }
        }
    }

    & .about__profiles {
        width: 100%;
        height: 800px;
        position: absolute;
        z-index: 3;
        pointer-events: none;

        &-item {
            display: flex;
            align-content: center;
            justify-content: center;
            width: max-content;
            background-color: #f7f7f7;
            border: 1px solid #f1f1f1;
            gap: 12px;
            border-radius: 999px;
            padding: 4px 28px 4px 4px;
            z-index: 12;
            will-change: transform, opacity;

            & > img {
                width: 48px;
                border-radius: 999px;
                object-fit: cover;
                object-position: center;

                @media (max-width: 768px) {
                    width: 42px;
                    height: 42px;
                }
            }

            &-texts {
                display: flex;
                flex-direction: column;
                justify-content: center;
                gap: 0px;

                &-name {
                    font-size: 20px;
                    font-weight: 500;
                    color: var(--color-black);
                    line-height: 100%;

                    @media (max-width: 768px) {
                        font-size: 18px;
                    }
                }

                &-role {
                    font-size: 14px;
                    font-weight: 400;
                    color: var(--color-gray-dark);

                    @media (max-width: 768px) {
                        font-size: 12px;
                    }
                }
            }
        }

        & .about__profiles-item:nth-child(1) {
            position: absolute;
            top: -98px;
            left: 96px;

            @media (max-width: 768px) {
                top: 12px;
                left: 24px;
                right: auto;
            }
        }

        & .about__profiles-item:nth-child(2) {
            position: absolute;
            top: -166px;
            left: 25%;

            @media (max-width: 768px) {
                top: -108px;
                left: 24px;
            }
        }

        & .about__profiles-item:nth-child(3) {
            position: absolute;
            top: -166px;
            left: 50%;

            @media (max-width: 768px) {
                top: 72px;
                right: 24px;
                left: auto;
            }
        }

        & .about__profiles-item:nth-child(4) {
            position: absolute;
            top: -96px;
            right: 96px;

            @media (max-width: 768px) {
                top: -48px;
                right: 24px;
                left: auto;
            }
        }
    }

    & .about__content {
        width: 70%;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        gap: 24px;
        position: relative;
        z-index: 4;
        margin-top: -124px;

        @media (max-width: 768px) {
            width: 100%;
            gap: 16px;
            margin-top: -124px;
        }

        &-image {
            width: 120px;
            object-fit: contain;
            object-position: center;

            @media (max-width: 768px) {
                width: 80px;
            }
        }

        &-title {
            text-align: center;
            line-height: 100%;
            max-width: 800px;
            font-weight: 400;
            color: var(--color-black);

            @media (max-width: 768px) {
                font-size: 32px;
            }

            & > strong {
                font-weight: 600;
                color: var(--color-primary);
            }
        }

        &-description {
            text-align: center;
            max-width: 600px;
            line-height: 120%;
            color: var(--color-gray-dark);

            & > strong {
                font-weight: 600;
                color: var(--color-black);
            }
        }

        &-button {
            padding: 14px 22px;
            border-radius: 999px;
            background-color: var(--color-primary);
            color: var(--color-white);
            border: none;
            font-weight: 500;
            font-family: var(--font-urbanist);
            font-size: 18px;
            letter-spacing: -0.02em;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            cursor: pointer;
        }
    }
`;

/* ─── componente ─── */
export function About() {
    const sectionRef = useRef<HTMLElement | null>(null);
    const imageWrapperRef = useRef<HTMLDivElement | null>(null);
    const bgTextRef = useRef<HTMLDivElement | null>(null);
    const tracesRef = useRef<HTMLDivElement | null>(null);
    const contentRef = useRef<HTMLElement | null>(null);
    const profileRefs = useRef<Array<HTMLDivElement | null>>([]);
    const [tracePaths, setTracePaths] = useState<TracePath[]>([]);

    const handleReserveClick = () => {
        openWhatsApp();
    };

    /* ── trace-path refs ── */
    const setProfileRef = useCallback(
        (index: number) => (node: HTMLDivElement | null) => {
            profileRefs.current[index] = node;
        },
        []
    );

    /* ── calcular caminhos SVG ── */
    const updateTracePaths = useCallback(() => {
        const section = sectionRef.current;
        const imageWrapper = imageWrapperRef.current;
        if (!section || !imageWrapper) return;

        const sectionRect = section.getBoundingClientRect();
        const imageRect = imageWrapper.getBoundingClientRect();
        const isMobile = window.innerWidth <= 768;
        const anchors = isMobile ? TRACE_ANCHORS_MOBILE : TRACE_ANCHORS_DESKTOP;

        const nextPaths = TEAM_MEMBERS.map((member, index) => {
            const card = profileRefs.current[index];
            if (!card) return null;

            const anchor = anchors[index] ?? { x: 0.5, y: isMobile ? 0.52 : 0.5 };

            const startX = imageRect.left - sectionRect.left + imageRect.width * clamp(anchor.x, 0.06, 0.94);
            const startY = imageRect.top - sectionRect.top + imageRect.height * clamp(anchor.y, 0.12, 0.88);

            const cardRect = card.getBoundingClientRect();
            const { centerX, edgeX, edgeY } = getCardTargetPoint(cardRect, sectionRect, startX, startY);
            const deltaX = edgeX - startX;
            const deltaY = edgeY - startY;
            const distance = Math.hypot(deltaX, deltaY);
            const horizontalDirection =
                Math.abs(deltaX) < 1
                    ? index < TEAM_MEMBERS.length / 2 ? -1 : 1
                    : Math.sign(deltaX);

            const horizontalBend = horizontalDirection * Math.max(28, Math.abs(centerX - startX) * 0.2);
            const arcHeight = Math.max(74, Math.abs(centerX - startX) * 0.3);
            const peakY = Math.min(startY, edgeY) - arcHeight;

            let controlOneX = startX + deltaX * 0.2 + horizontalBend;
            let controlTwoX = startX + deltaX * 0.8 + horizontalBend * 0.55;
            let controlOneY = peakY;
            let controlTwoY = edgeY - arcHeight * 0.18;

            if (isMobile && distance > 0) {
                const sectionCenterX = sectionRect.width / 2;
                const outwardDirection = startX < sectionCenterX ? -1 : 1;
                const curveSpread = Math.max(74, distance * 0.36);
                const arcLift = Math.max(96, distance * 0.34);
                const normalX = -deltaY / distance;
                const normalY = deltaX / distance;
                const normalOffset = Math.max(42, distance * 0.22) * outwardDirection;

                controlOneX = startX + deltaX * 0.16 + outwardDirection * curveSpread;
                controlTwoX = startX + deltaX * 0.84 + outwardDirection * curveSpread * 0.82;
                controlOneY = startY - arcLift;
                controlTwoY = edgeY - arcLift * 0.28;

                controlOneX += normalX * normalOffset;
                controlTwoX += normalX * normalOffset * 0.6;
                controlOneY += normalY * normalOffset * 0.7;
                controlTwoY += normalY * normalOffset * 0.35;
            }

            if (!isMobile && index === 0) {
                const invertedBellyY = Math.max(startY, edgeY) + arcHeight * 0.16;
                controlOneX = startX + deltaX * 0.18 - horizontalBend * 0.6;
                controlTwoX = startX + deltaX * 0.78 - horizontalBend * 0.25;
                controlOneY = invertedBellyY;
                controlTwoY = edgeY + arcHeight * 0.06;
            }

            return {
                id: member.id,
                d: `M ${startX.toFixed(2)} ${startY.toFixed(2)} C ${controlOneX.toFixed(2)} ${controlOneY.toFixed(2)} ${controlTwoX.toFixed(2)} ${controlTwoY.toFixed(2)} ${edgeX.toFixed(2)} ${edgeY.toFixed(2)}`,
            };
        }).filter((path): path is TracePath => Boolean(path));

        setTracePaths(nextPaths);
    }, []);

    /* ── layout: caminhos SVG ── */
    useLayoutEffect(() => {
        updateTracePaths();

        const section = sectionRef.current;
        if (!section) return;

        let resizeObserver: ResizeObserver | null = null;

        if (typeof ResizeObserver !== 'undefined') {
            resizeObserver = new ResizeObserver(() => updateTracePaths());
            resizeObserver.observe(section);
            if (imageWrapperRef.current) resizeObserver.observe(imageWrapperRef.current);
            profileRefs.current.forEach((card) => {
                if (card) resizeObserver?.observe(card);
            });
        }

        const onResize = () => updateTracePaths();
        window.addEventListener('resize', onResize);
        window.addEventListener('orientationchange', onResize);

        if (document.fonts?.ready) {
            void document.fonts.ready.then(() => updateTracePaths());
        }

        const frame = requestAnimationFrame(() => updateTracePaths());

        return () => {
            cancelAnimationFrame(frame);
            resizeObserver?.disconnect();
            window.removeEventListener('resize', onResize);
            window.removeEventListener('orientationchange', onResize);
        };
    }, [updateTracePaths]);

    useEffect(() => {
        if (!sectionRef.current || tracePaths.length === 0) {
            return;
        }

        gsap.registerPlugin(ScrollTrigger);

        const context = gsap.context(() => {
            const traceElements = gsap.utils.toArray<SVGPathElement>('.about__traces-path');

            if (traceElements.length === 0) {
                return;
            }

            gsap.set(traceElements, { opacity: 0, strokeDashoffset: 28 });

            gsap.to(traceElements, {
                opacity: 0.65,
                strokeDashoffset: 0,
                duration: 1.2,
                stagger: 0.14,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 76%',
                    once: true,
                },
            });
        }, sectionRef);

        return () => {
            context.revert();
        };
    }, [tracePaths.length]);

    return (
        <AboutContainer id="sobre" ref={sectionRef}>
            <motion.div
                className="about__text-bg"
                ref={bgTextRef}
                variants={revealFade}
                initial="hidden"
                whileInView="visible"
                viewport={viewportReveal}
            >
                <Text variant="korean" className="about__text-bg-title">
                    우리팀원
                </Text>
            </motion.div>

            <motion.div
                className="about__traces"
                ref={tracesRef}
                aria-hidden="true"
                variants={revealFade}
                initial="hidden"
                whileInView="visible"
                viewport={viewportReveal}
            >
                <svg className="about__traces-svg" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                    {tracePaths.map(({ id, d }, index) => (
                        <path key={id} d={d} className="about__traces-path" data-trace-index={index + 1} />
                    ))}
                </svg>
            </motion.div>

            <motion.div
                className="about__image-bg"
                ref={imageWrapperRef}
                variants={revealSoft}
                initial="hidden"
                whileInView="visible"
                viewport={viewportReveal}
            >
                <Image
                    src="/about-group-image-desktop.png"
                    alt="Imagem da equipe Nuri Viagens"
                    width={400}
                    height={300}
                    unoptimized
                    className="desktop-image"
                    onLoad={updateTracePaths}
                />
                <Image
                    src="/about-group-image-mobile.png"
                    alt="Imagem da equipe Nuri Viagens"
                    width={400}
                    height={300}
                    unoptimized
                    className="mobile-image"
                    onLoad={updateTracePaths}
                />
            </motion.div>

            <motion.div className="about__profiles" variants={revealFade} initial="hidden" whileInView="visible" viewport={viewportReveal}>
                {TEAM_MEMBERS.map(({ id, name, role, image }, index) => (
                    <motion.div
                        key={id}
                        ref={setProfileRef(index)}
                        className="about__profiles-item"
                        data-trace-index={index + 1}
                        variants={revealSoft}
                        initial="hidden"
                        whileInView="visible"
                        viewport={viewportReveal}
                        transition={{
                            duration: 0.74,
                            delay: index * 0.09,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <Image
                            src={image}
                            alt={`Foto de ${name}, ${role} da Nuri Viagens`}
                            width={200}
                            height={200}
                            className="about__profiles-image"
                        />
                        <div className="about__profiles-item-texts">
                            <Text variant="h5" className="about__profiles-item-texts-name">
                                {name}
                            </Text>
                            <Text variant="body" className="about__profiles-item-texts-role">
                                {role}
                            </Text>
                        </div>
                    </motion.div>
                ))}
            </motion.div>

            <motion.main
                className="about__content"
                ref={contentRef}
                variants={sectionStagger}
                initial="hidden"
                whileInView="visible"
                viewport={viewportReveal}
            >
                <motion.div variants={revealSoft}>
                    <Image
                        src="/logo-nuri-viagens-black.svg"
                        alt="Logo da Nuri Viagens"
                        width={200}
                        height={100}
                        className="about__content-image"
                    />
                </motion.div>
                <motion.div variants={revealUp}>
                    <Text variant="h2" className="about__content-title">
                        Conheça a equipe que <strong>tornará</strong> sua viagem inesquecível
                    </Text>
                </motion.div>
                <motion.div variants={revealUp}>
                    <Text variant="body" className="about__content-description">
                        Dorameira como você, que <strong>ama a cultura coreana</strong> e trabalha para que sua única
                        preocupação seja <strong>aproveitar o momento.</strong>
                    </Text>
                </motion.div>
                <motion.div variants={revealUp}>
                    <button
                        type="button"
                        className="about__content-button button-hover-reveal"
                        onClick={handleReserveClick}
                    >
                        <span className="text-reveal">
                            <span className="text-reveal__inner">Reservar agora</span>
                            <span className="text-reveal__clone" aria-hidden="true">Reservar agora</span>
                        </span>
                        <span className="button-hover-reveal__icon">
                            <ArrowUpRightIcon weight="regular" />
                        </span>
                    </button>
                </motion.div>
            </motion.main>
        </AboutContainer>
    );
}

export default About;
