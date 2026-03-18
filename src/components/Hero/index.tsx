"use client";
import styled from "@emotion/styled";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { motion } from "framer-motion";
import { revealSoft, revealUp, sectionStagger } from "../animationPresets";

/* ╔══════════════════════════════════════════════════════════════╗
   ║  EDITE OS VALORES ABAIXO PARA PERSONALIZAR A HERO SECTION  ║
   ╚══════════════════════════════════════════════════════════════╝ */

/* ─── Conteúdo ─── */
const TITLE = "Diversos roteiros um só objetivo: transformar a fantasia dos doramas em momentos reais.";
const DESCRIPTION = "Diversos roteiros, um só objetivo: entregar a viagem perfeita para você viver o melhor do destino.";
const BUTTON_TEXT = "Ver pacotes";
const PACKAGES_SECTION_SELECTOR = "#pacotes";

/* ─── Imagens ─── */
const PHONE_IMAGE = "/mobile-hero.png";
const PHONE_ALT = "Nuri Viagens";

/* ─── Cards (4 obrigatórios) ─── */
const CARDS = [
    { src: "/hero-1.png", alt: "Destino 1" },
    { src: "/hero-2.png", alt: "Destino 2" },
    { src: "/hero-3.png", alt: "Destino 3" },
    { src: "/hero-4.png", alt: "Destino 4" },
];

/* ─── Blobs de fundo ─── */
const BLOBS = [
    { color: "#E087AB", left: "0%", top: "400px", rotate: "2deg" },
    { color: "#fee2ed", left: "40%", top: "600px", rotate: "20deg" },
    { color: "#E087AB", left: "80%", top: "600px", rotate: "40deg" },
];

/* ─── Linhas tracejadas SVG ─── */
const DASHED_LINES = [
    { d: "M 170 100 C 60 160, 80 300, 310 340" },
    { d: "M 830 100 C 940 160, 920 300, 690 340" },
];
const LINE_COLOR = "#1a1a1a";
const LINE_STROKE_WIDTH = 2;
const LINE_DASHARRAY = "8 8";
const LINE_OPACITY = 0.25;

/* ─── Styled ─── */
const Container = styled.section`
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-direction: column;
    gap: 12px;
    padding: 96px 0 0 0;
    position: relative;
    width: 100%;
    max-width: 1920px;
    margin: 0 auto;
    min-height: 98dvh;
    max-height: 110vh;

    @media (max-width: 768px) {
        padding: 96px 0 0 0;
        width: 100%;
        min-height: 98dvh;
        max-height: 106vh;
    }

    & .bg {
        position: absolute;
        top: 0;
        left: 50%;
        transform: translateX(-50%);
        width: calc(100% - 48px);
        height: 100%;
        z-index: -1;
        border-radius: 48px;
        overflow: hidden;

        @media (max-width: 768px) {
            width: calc(100% - 24px);
            border-radius: 24px;
        }

        &__blob {
            opacity: 0.6;
            width: 600px;
            height: 600px;
            position: absolute;
            transform-origin: top left;
            border-radius: 48px;
            filter: blur(125px);

            @media (max-width: 768px) {
                opacity: 0.3;
            }
        }
    }

    & .hero__texts {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 24px;
        padding: 0 24px;
        width: 100%;

        @media (max-width: 768px) {
            gap: 16px;
        }

        &-title {
            max-width: 780px;
            text-align: center;
            font-size: 48px;
            line-height: 100%;
            font-weight: 500;
            letter-spacing: -0.05em;
            color: var(--color-black);
            font-family: var(--font-urbanist);

            @media (max-width: 768px) {
                font-size: 28px;
            }
        }

        &-description {
            font-size: 18px;
            max-width: 600px;
            text-align: center;
            line-height: 120%;
            font-weight: 400;
            letter-spacing: -0.02em;
            color: var(--color-gray-dark);
            font-family: var(--font-urbanist);

            & > strong {
                font-weight: 600;
                color: var(--color-black);
            }

            @media (max-width: 768px) {
                font-size: 16px;
            }
        }

        &-button {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            padding: 14px 22px;
            border-radius: 999px;
            font-family: var(--font-urbanist);
            font-size: 18px;
            letter-spacing: -0.02em;
            font-weight: 500;
            line-height: 100%;
            cursor: pointer;
            white-space: nowrap;
            border: none;
            background-color: var(--color-primary);
            color: var(--color-white);

            & > svg {
                width: 20px;
                height: 20px;
                flex-shrink: 0;
            }
        }
    }

    & .hero__content {
        width: 100%;
        position: relative;
        overflow: hidden;
        height: 620px;
        display: flex;
        align-items: center;
        justify-content: center;

        @media (max-width: 768px) {
            height: 480px;
        }

        &-lines {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            z-index: 0;
            pointer-events: none;

            @media (max-width: 768px) {
                display: none;
            }
        }

        & > img {
            position: relative;
            top: 240px;
            width: fit-content;
            height: 920px;

            @media (max-width: 768px) {
                top: 140px;
                width: auto;
                height: 540px;
            }
        }

        &-card {
            width: 280px;
            height: 220px;
            position: absolute;
            background-color: var(--color-white);
            border: 6px solid var(--color-white);
            border-radius: 24px;
            display: flex;
            align-items: center;
            overflow: hidden;
            justify-content: center;

            @media (max-width: 768px) {
                width: 160px;
                height: 120px;
                border-radius: 16px;
            }

            & > img {
                width: 100%;
                height: 100%;
                object-fit: cover;
            }

            &--1 {
                left: 5%;
                top: 25%;
                translate: 0 -50%;

                @media (max-width: 768px) {
                    right: 5%;
                    left: auto;
                    top: 25%;
                }
            }

            &--2 {
                left: 25%;
                top: 50%;
                translate: 0 -50%;

                @media (max-width: 768px) {
                    left: 5%;
                    top: 75%;
                }
            }

            &--3 {
                right: 25%;
                top: 50%;
                translate: 0 -50%;

                @media (max-width: 768px) {
                    display: none;
                }
            }

            &--4 {
                right: 5%;
                top: 25%;
                translate: 0 -50%;

                @media (max-width: 768px) {
                    display: none;
                }
            }
        }
    }
`;

export default function HeroSection() {
    const handleButtonClick = () => {
        const packagesSection = document.querySelector<HTMLElement>(PACKAGES_SECTION_SELECTOR);

        if (!packagesSection) {
            return;
        }

        packagesSection.scrollIntoView({ behavior: "smooth", block: "start" });

        if (window.location.hash !== PACKAGES_SECTION_SELECTOR) {
            window.history.replaceState(null, "", PACKAGES_SECTION_SELECTOR);
        }
    };

    return (
        <Container id="inicio">
            <div className="bg">
                {BLOBS.map((b, i) => (
                    <div
                        key={i}
                        className="bg__blob"
                        style={{
                            left: b.left,
                            top: b.top,
                            transform: `rotate(${b.rotate})`,
                            background: `linear-gradient(${b.color}, transparent)`,
                        }}
                    />
                ))}
            </div>

            <motion.aside
                className="hero__texts"
                variants={sectionStagger}
                initial="hidden"
                animate="visible"
            >
                <motion.div variants={revealUp}>
                    <h1 className="hero__texts-title">{TITLE}</h1>
                </motion.div>
                <motion.div variants={revealUp}>
                    <p className="hero__texts-description">{DESCRIPTION}</p>
                </motion.div>
                <motion.div variants={revealUp}>
                    <button type="button" className="hero__texts-button button-hover-reveal" onClick={handleButtonClick}>
                        <span className="text-reveal">
                            <span className="text-reveal__inner">{BUTTON_TEXT}</span>
                            <span className="text-reveal__clone" aria-hidden="true">{BUTTON_TEXT}</span>
                        </span>
                        <span className="button-hover-reveal__icon">
                            <ArrowUpRightIcon weight="regular" />
                        </span>
                    </button>
                </motion.div>
            </motion.aside>

            <main className="hero__content">
                <motion.svg
                    className="hero__content-lines"
                    viewBox="0 0 1000 620"
                    preserveAspectRatio="none"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.22 }}
                >
                    {DASHED_LINES.map((line, i) => (
                        <path
                            key={i}
                            d={line.d}
                            stroke={LINE_COLOR}
                            strokeWidth={LINE_STROKE_WIDTH}
                            strokeDasharray={LINE_DASHARRAY}
                            strokeLinecap="round"
                            opacity={LINE_OPACITY}
                        />
                    ))}
                </motion.svg>

                <img src={PHONE_IMAGE} alt={PHONE_ALT} loading="lazy" />

                {CARDS.map((card, i) => (
                    <motion.div
                        key={i}
                        className={`hero__content-card hero__content-card--${i + 1}`}
                        variants={revealSoft}
                        initial="hidden"
                        animate="visible"
                        transition={{
                            delay: 0.34 + i * 0.1,
                            duration: 0.8,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <img src={card.src} alt={card.alt} loading="lazy" />
                    </motion.div>
                ))}
            </main>
        </Container>
    );
}
