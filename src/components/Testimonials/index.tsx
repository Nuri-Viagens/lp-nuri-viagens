'use client';

import styled from '@emotion/styled';
import { ArrowUpRightIcon, ArrowLeftIcon, ArrowRightIcon } from '@phosphor-icons/react';
import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import type { SyntheticEvent } from 'react';
import { Autoplay, FreeMode } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperInstance } from 'swiper';
import { revealFade, revealSoft, revealUp, sectionStagger, viewportReveal } from '../animationPresets';
import Text from '../Text';
import { openWhatsApp } from '@/utils/whatsapp';

type TestimonialItem = {
    id: string;
    author: string;
    profileInfo: string;
    timeLabel: string;
    location: string;
    locationFlagSrc?: string;
    review?: string;
    likes?: number;
    coverImageSrc?: string;
    avatarSrc?: string;
};

const DEFAULT_REVIEW_IMAGE = '/open-graph.png';
const DEFAULT_LOCATION_FLAG = '/flag-br.svg';

const BASE_TESTIMONIALS_DATA: TestimonialItem[] = [
    {
        id: 'rayane-isidio',
        author: 'Rayane Isidio',
        profileInfo: '3 avaliações · 10 fotos',
        timeLabel: '1 mês atrás',
        location: 'Maricá - RJ',
        review:
            'Somos uma agência de viagens especializada em experiências nacionais e internacionais. As excursões me levaram a lugares incríveis, mas o melhor de tudo foram as pessoas. Fiz amizades que eu quero carregar comigo por toda a vida.',
        likes: 3,
        coverImageSrc: '/hero-1.png',
        avatarSrc: '/rayane-isidio.png',
    },
    {
        id: 'adriana-santos',
        author: 'Adriana Santos',
        profileInfo: 'Local Guide · 3 avaliações · 5 fotos',
        timeLabel: '1 mês atrás',
        location: 'Rio de Janeiro',
        review:
            'A melhor agência de viagens que eu conheço. As meninas sonham e surtam com a gente, e as facilidades de pagamento ajudam muito. A Carol e a Ray arrasam em tudo o que fazem.',
        likes: 2,
        coverImageSrc: '/hero-2.png',
    },
    {
        id: 'julia-jones',
        author: 'Julia Jones',
        profileInfo: '2 avaliações · 1 foto',
        timeLabel: '1 mês atrás',
        location: 'São Paulo',
        review:
            'Fomos na excursão do Park Bo-gum e foi simplesmente incrível. Foi uma ótima organização, com certeza faremos mais excursões com ela.',
        likes: 1,
        coverImageSrc: '/about-group-image-desktop.png',
        avatarSrc: '/juliana.png',
    },
    {
        id: 'leticia-aranha',
        author: 'leticia aranha',
        profileInfo: '1 avaliação',
        timeLabel: '1 mês atrás',
        location: 'Brasil',
        review:
            'Experiência fantástica com a Nuri Viagens. Desde o primeiro contato para o orçamento até o final, o atendimento foi impecável. Recomendo muito.',
        likes: 1,
        coverImageSrc: '/hero-3.png',
    },
    {
        id: 'karine-jesus',
        author: 'Karine Jesus',
        profileInfo: '1 avaliação',
        timeLabel: '1 mês atrás',
        location: 'Brasil',
        review:
            'Melhor agência de viagem. Super segura e com os melhores preços e pacotes de viagem nacional e internacional. Equipe maravilhosa.',
        likes: 1,
        coverImageSrc: '/hero-4.png',
    },
    {
        id: 'stephanie-abreu',
        author: 'Stephanie Abreu',
        profileInfo: '8 avaliações',
        timeLabel: '1 mês atrás',
        location: 'Brasil',
        review:
            'Sem sombra de dúvidas a melhor empresa para dorameiras. Já viajei 4 vezes com elas. Não fazem apenas viagens, realizam sonhos com muito afeto e profissionalismo.',
        likes: 2,
    },
    {
        id: 'fran-dantas',
        author: 'Fran Dantas',
        profileInfo: '2 avaliações',
        timeLabel: '1 mês atrás',
        location: 'Brasil',
        review: 'Minha experiência foi maravilhosa. Já viajei com a Nuri Viagens 4 vezes. O atendimento é muito top.',
        likes: 2,
    },
    {
        id: 'cristiane-surgek',
        author: 'Cristiane De Assis Surgek',
        profileInfo: '1 avaliação',
        timeLabel: '1 mês atrás',
        location: 'Brasil',
        review:
            'A Nuri Viagens encanta desde o primeiro atendimento. As meninas são atenciosas, acolhedoras e transmitem confiança. O sonho é tratado com carinho.',
        likes: 1,
    },
    {
        id: 'marcia-campos',
        author: 'Marcia Campos',
        profileInfo: '3 avaliações',
        timeLabel: '1 mês atrás',
        location: 'Brasil',
        review:
            'Já viajei pela Nuri Viagens três vezes e todas foram muito satisfatórias. Me sinto segura em cada etapa e em boas mãos. Recomendo de coração.',
        likes: 2,
    },
    {
        id: 'tatiane-nascimento',
        author: 'Tatiane Nascimento',
        profileInfo: '3 avaliações · 1 foto',
        timeLabel: '1 mês atrás',
        location: 'Brasil',
        review:
            'Fiz o bate-volta com a Carol e foi tudo maravilhoso. Ela tem muito cuidado com todo o roteiro e oferece uma experiência incrível.',
        likes: 2,
    },
    {
        id: 'cassia-medeiros',
        author: 'Cassia Medeiros',
        profileInfo: '3 avaliações',
        timeLabel: '2 semanas atrás',
        location: 'Brasil',
        review:
            'Gostaria de expressar minha sincera gratidão pela primeira experiência com vocês. Foram momentos inesquecíveis e novas amizades para sempre.',
        likes: 1,
    },
    {
        id: 'alini-fidelis',
        author: 'Alini Fidelis',
        profileInfo: '3 avaliações · 3 fotos',
        timeLabel: '1 mês atrás',
        location: 'Brasil',
        review:
            'Foi maravilhoso. Fui para o fanmeeting do Bogun e também para um passeio incrível pela Liberdade e Bom Retiro.',
        likes: 1,
    },
    {
        id: 'brunna-mascarenhas',
        author: 'Brunna Mascarenhas',
        profileInfo: '3 avaliações · 2 fotos',
        timeLabel: '1 mês atrás',
        location: 'Brasil',
        review:
            'Empresa incrível, com credibilidade e super comprometida em proporcionar ao cliente uma experiência inesquecível. Recomendo.',
        likes: 1,
    },
    {
        id: 'flavia-rodrigues',
        author: 'Flávia Rodrigues',
        profileInfo: '1 avaliação · 6 fotos',
        timeLabel: '1 mês atrás',
        location: 'Brasil',
        review:
            'A Nuri é formada por pessoas que atendem e entendem pessoas, com suporte total para realizarmos os passeios de forma tranquila e segura.',
        likes: 1,
    }
];

const TESTIMONIAL_IMAGE_POOL = [
    '/depoimento-image-1.webp',
    '/depoimento-image-2.webp',
    '/depoimento-image-3.webp',
    '/depoimento-image-4.webp',
    '/depoimento-image-5.webp',
    '/depoimento-image-6.webp',
    '/depoimento-image-7.webp',
    '/depoimento-image-8.webp',
    '/depoimento-image-9.webp',
    '/depoimento-image-10.webp',
];

const TESTIMONIALS_DATA: TestimonialItem[] = BASE_TESTIMONIALS_DATA.map((testimonial, index) => ({
    ...testimonial,
    coverImageSrc: TESTIMONIAL_IMAGE_POOL[index % TESTIMONIAL_IMAGE_POOL.length],
}));

const TestimonialsContainer = styled.section`
    width: 100%;
    max-width: 1920px;
    margin: 0 auto;
    padding: 48px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px;
    align-items: start;
    position: relative;
    overflow: hidden;
    scroll-margin-top: calc(var(--header-height, 84px) + 20px);

    @media (max-width: 1024px) {
        grid-template-columns: 1fr;
    }

    @media (max-width: 768px) {
        padding: 32px 24px;
        gap: 20px;
    }

    .testimonials__texts {
        width: 80%;
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 20px;
        padding: 16px 0;

        @media (max-width: 768px) {
            width: 100%;
        }

        &-absolute {
            position: absolute;
            left: 0;
            top: -6px;
            z-index: -1;
            
            pointer-events: none;

            &-text {
                font-size: 64px;
                line-height: 1;
                opacity: 0.15;
                color: var(--color-gray-light);
                white-space: nowrap;
            }
        }

        &-title {
            font-size: 48px;
            line-height: 100%;
            font-weight: 500;
            color: var(--color-black);
            letter-spacing: var(--letter-spacing-title);
            font-family: var(--font-urbanist);

            @media (max-width: 768px) {
                font-size: 32px;
            }

            > strong {
                color: var(--color-primary);
                font-weight: 600;
            }
        }

        &-description {
            font-size: 24px;
            line-height: 1.18;
            font-weight: 400;
            color: var(--color-gray-light);
            font-family: var(--font-urbanist);

            @media (max-width: 768px) {
                font-size: 18px;
            }
        }

        &-button {
            padding: 14px 22px;
            border-radius: 999px;
            background-color: var(--color-primary);
            color: var(--color-white);
            font-family: var(--font-urbanist);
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

    .testimonials__content {
        min-width: 0;
        width: 100%;
        position: relative;
        display: flex;
        flex-direction: column;
        gap: 18px;

        &::before {
            content: '';
            position: absolute;
            right: -180px;
            bottom: -180px;
            width: 540px;
            height: 540px;
            border-radius: 999px;
            background: var(--color-primary-light);
            pointer-events: none;

            @media (max-width: 768px) {
                right: 20px;
            }
        }
    }

    .testimonials__slider-shell {
        width: calc(100% + 48px);
        position: relative;
        z-index: 1;
        overflow: hidden;
    }

    .testimonials__swiper {
        width: 100%;
        position: relative;
        display: block;
        overflow: visible;

        .swiper-wrapper {
            display: flex;
            transition-property: transform;
            box-sizing: content-box;
            align-items: stretch;
        }

        .swiper-slide {
            flex-shrink: 0;
            display: block;
            width: clamp(280px, 35vw, 440px);
            height: auto;
        }
    }

    .testimonial-card {
        height: 100%;
        border-radius: 24px;
        background: #f6f0f3;
        display: flex;
        flex-direction: column;
        gap: 14px;
        padding: 14px;

        &__media {
            width: 100%;
            height: 220px;
            border-radius: 20px;
            overflow: hidden;

            > img {
                width: 100%;
                height: 100%;
                object-fit: cover;
                object-position: center;
            }
        }

        &__body {
            min-height: 136px;
            display: flex;
            align-items: flex-start;

            @media (max-width: 768px) {
                min-height: auto;
            }
        }

        &__quote {
            margin: 0;
            font-size: 18px;
            line-height: 1.26;
            color: #101010;
            letter-spacing: var(--letter-spacing-body);
            font-family: var(--font-urbanist);
            display: -webkit-box;
            -webkit-line-clamp: 5;
            -webkit-box-orient: vertical;
            overflow: hidden;
            text-overflow: ellipsis;

            @media (max-width: 768px) {
                font-size: 16px;
            }
        }

        &__footer {
            margin-top: auto;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
        }

        &__author {
            min-width: 0;
            display: flex;
            align-items: center;
            gap: 10px;

            &-avatar {
                width: 42px;
                height: 42px;
                border-radius: 999px;
                flex-shrink: 0;
                background: var(--color-primary);
                border: 1px solid rgba(251, 251, 251, 0.86);
                display: inline-flex;
                align-items: center;
                justify-content: center;
                box-shadow: 0 6px 16px rgba(224, 135, 171, 0.35);

                &-logo {
                    width: 26px;
                    height: 26px;
                    object-fit: contain;
                }

                @media (max-width: 768px) {
                    width: 36px;
                    height: 36px;

                    &-logo {
                        width: 22px;
                        height: 22px;
                    }
                }
            }

            &-texts {
                min-width: 0;
                display: flex;
                flex-direction: column;
                gap: 0px;
            }

            &-name {
                font-size: 16px;
                font-weight: 500;
                color: #111;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }

            &-meta {
                display: flex;
                align-items: center;
                gap: 8px;
                min-width: 0;
                max-width: 100%;
                font-size: 13px;
                color: var(--color-gray-dark);

                &-time,
                &-location {
                    min-width: 0;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }

                &-time {
                    flex: 0 1 auto;
                }

                &-location {
                    flex: 1;
                }

                &-flag {
                    width: 18px;
                    height: 18px;
                    flex-shrink: 0;
                    border-radius: 999px;
                    overflow: hidden;
                    border: 1px solid rgba(5, 5, 5, 0.1);
                    background: var(--color-white);
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;

                    > img {
                        width: 100%;
                        height: 100%;
                        object-fit: cover;
                    }
                }
            }
        }
    }

    .testimonials__controls {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        position: relative;
        z-index: 1;
        padding: 0px;

        &-counter {
            font-size: 20px;
            font-weight: 300;
            color: var(--color-gray-dark);
            font-family: var(--font-urbanist);
            letter-spacing: var(--letter-spacing-body);

            > strong {
                color: var(--color-black);
                font-weight: 600;
            }
        }

        &-nav {
            display: inline-flex;
            align-items: center;
            border-radius: 14px;
            overflow: hidden;
            gap: 6px;

            &-button {
                width: 52px;
                height: 52px;
                border-radius: 99px;
                border: none;
                background: rgba(251, 251, 251, 0.95);
                border: 2px solid var(--color-primary-light);
                color: #1a1a1a;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.35s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.35s cubic-bezier(0.22, 1, 0.36, 1);

                &:hover,
                &:focus-visible {
                    transform: translateY(-2px) scale(1.03);
                    border-color: var(--color-primary);
                    background: var(--color-white);
                }

                > svg {
                    width: 24px;
                    height: 24px;
                }
            }
        }
    }
`;

const handleImageFallback = (event: SyntheticEvent<HTMLImageElement>, fallbackSrc: string) => {
    const imageElement = event.currentTarget;

    if (imageElement.dataset.fallbackApplied === 'true') {
        return;
    }

    imageElement.dataset.fallbackApplied = 'true';
    imageElement.src = fallbackSrc;
};

export function Testimonials() {
    const sectionRef = useRef<HTMLElement | null>(null);
    const swiperRef = useRef<SwiperInstance | null>(null);
    const [activeSlideIndex, setActiveSlideIndex] = useState(0);
    const [isAutoplayEnabled, setIsAutoplayEnabled] = useState(false);

    useEffect(() => {
        const sectionElement = sectionRef.current;

        if (!sectionElement || typeof IntersectionObserver === 'undefined') {
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                const [entry] = entries;

                if (!entry) {
                    return;
                }

                setIsAutoplayEnabled(entry.isIntersecting && entry.intersectionRatio >= 0.45);
            },
            {
                threshold: [0.2, 0.45, 0.72],
            },
        );

        observer.observe(sectionElement);

        return () => {
            observer.disconnect();
        };
    }, []);

    useEffect(() => {
        const swiper = swiperRef.current;

        if (!swiper?.autoplay) {
            return;
        }

        if (isAutoplayEnabled) {
            swiper.autoplay.start();
            return;
        }

        swiper.autoplay.stop();
    }, [isAutoplayEnabled]);

    const totalSlides = TESTIMONIALS_DATA.length;
    const currentCounter = String(activeSlideIndex + 1).padStart(2, '0');
    const totalCounter = String(totalSlides).padStart(2, '0');

    const handlePrev = () => {
        swiperRef.current?.slidePrev();
    };

    const handleNext = () => {
        swiperRef.current?.slideNext();
    };

    const handleContactClick = () => {
        openWhatsApp();
    };

    return (
        <TestimonialsContainer id="depoimentos" ref={sectionRef}>
            <motion.div
                className="testimonials__texts"
                variants={sectionStagger}
                initial="hidden"
                whileInView="visible"
                viewport={viewportReveal}
            >
                <motion.div className="testimonials__texts-absolute" variants={revealFade}>
                    <Text variant="korean" className="testimonials__texts-absolute-text">
                        진짜 후기
                    </Text>
                </motion.div>

                <motion.div variants={revealUp}>
                    <Text variant="h2" className="testimonials__texts-title">
                        Quem <strong>viaja, recomenda.</strong> Nota máxima entre nossos clientes.
                    </Text>
                </motion.div>

                <motion.div variants={revealUp}>
                    <Text variant="body" className="testimonials__texts-description">
                        Feedbacks reais enviados por nossos viajantes. Transparência total em cada depoimento.
                    </Text>
                </motion.div>

                <motion.button type="button" className="testimonials__texts-button button-hover-reveal" onClick={handleContactClick} variants={revealUp}>
                    <span className="text-reveal">
                        <span className="text-reveal__inner">Entrar em contato</span>
                        <span className="text-reveal__clone" aria-hidden="true">Entrar em contato</span>
                    </span>
                    <span className="button-hover-reveal__icon">
                        <ArrowUpRightIcon weight="regular" />
                    </span>
                </motion.button>
            </motion.div>

            <motion.div
                className="testimonials__content"
                variants={revealSoft}
                initial="hidden"
                whileInView="visible"
                viewport={viewportReveal}
                transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1] }}
            >
                <div className="testimonials__slider-shell">
                    <Swiper
                        modules={[Autoplay, FreeMode]}
                        className="testimonials__swiper"
                        slidesPerView="auto"
                        spaceBetween={16}
                        freeMode={{ enabled: true, momentum: true, momentumRatio: 0.35, sticky: false }}
                        autoplay={{
                            delay: 3800,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true,
                            stopOnLastSlide: true,
                        }}
                        loop={false}
                        speed={900}
                        grabCursor
                        onSwiper={(swiperInstance) => {
                            swiperRef.current = swiperInstance;
                            setActiveSlideIndex(swiperInstance.realIndex);

                            if (!isAutoplayEnabled) {
                                swiperInstance.autoplay.stop();
                            }
                        }}
                        onSlideChange={(swiperInstance) => {
                            setActiveSlideIndex(swiperInstance.realIndex);
                        }}
                    >
                        {TESTIMONIALS_DATA.map((testimonial) => {
                            const hasReviewText = Boolean(testimonial.review?.trim());

                            return (
                                <SwiperSlide key={testimonial.id}>
                                    <article className="testimonial-card">
                                        <div className="testimonial-card__media">
                                            <img
                                                src={testimonial.coverImageSrc ?? DEFAULT_REVIEW_IMAGE}
                                                alt={`Foto do depoimento de ${testimonial.author}`}
                                                onError={(event) => handleImageFallback(event, DEFAULT_REVIEW_IMAGE)}
                                            />
                                        </div>

                                        <div className="testimonial-card__body">
                                            {hasReviewText ? (
                                                <p className="testimonial-card__quote">
                                                    "{testimonial.review}"
                                                </p>
                                            ) : null}
                                        </div>

                                        <footer className="testimonial-card__footer">
                                            <div className="testimonial-card__author">
                                                <span
                                                    className="testimonial-card__author-avatar"
                                                    role="img"
                                                    aria-label={`Sem foto de perfil de ${testimonial.author}`}
                                                >
                                                    <img
                                                        src="/logo-nuri-viagens-white.svg"
                                                        alt=""
                                                        className="testimonial-card__author-avatar-logo"
                                                        aria-hidden="true"
                                                    />
                                                </span>

                                                <div className="testimonial-card__author-texts">
                                                    <span className="testimonial-card__author-name">{testimonial.author}</span>
                                                    <span className="testimonial-card__author-meta">
                                                        <span className="testimonial-card__author-meta-time">{testimonial.timeLabel} em</span>
                                                        <span className="testimonial-card__author-meta-flag" aria-hidden="true">
                                                            <img
                                                                src={testimonial.locationFlagSrc ?? DEFAULT_LOCATION_FLAG}
                                                                alt=""
                                                                onError={(event) => handleImageFallback(event, DEFAULT_LOCATION_FLAG)}
                                                            />
                                                        </span>
                                                        <span className="testimonial-card__author-meta-location">{testimonial.location}</span>
                                                    </span>
                                                </div>
                                            </div>
                                        </footer>
                                    </article>
                                </SwiperSlide>
                            );
                        })}
                    </Swiper>
                </div>

                <div className="testimonials__controls">
                    <span className="testimonials__controls-counter">
                        <strong>{currentCounter}</strong>/{totalCounter}
                    </span>

                    <div className="testimonials__controls-nav">
                        <button
                            type="button"
                            className="testimonials__controls-nav-button"
                            aria-label="Depoimento anterior"
                            onClick={handlePrev}
                        >
                            <ArrowLeftIcon weight="regular" />
                        </button>

                        <button
                            type="button"
                            className="testimonials__controls-nav-button"
                            aria-label="Próximo depoimento"
                            onClick={handleNext}
                        >
                            <ArrowRightIcon weight="regular" />
                        </button>
                    </div>
                </div>
            </motion.div>
        </TestimonialsContainer>
    );
}

export default Testimonials;
