'use client';

import styled from '@emotion/styled';
import { InstagramLogoIcon, SealCheckIcon, WhatsappLogoIcon } from '@phosphor-icons/react';
import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Autoplay, FreeMode } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperInstance } from 'swiper';
import { revealFade, revealSoft, revealUp, sectionStagger, viewportReveal } from '../animationPresets';
import { createWhatsAppUrl } from '@/utils/whatsapp';

type FooterLinkItem = {
    label: string;
    href: string;
};

type FooterGalleryItem = {
    id: string;
    src: string;
    alt: string;
    permalink?: string;
};

const INSTAGRAM_URL = 'https://www.instagram.com/nuriviagens_';
const INSTAGRAM_HANDLE = 'nuriviagens_';
const ALEPH_WHATSAPP_URL = 'https://wa.me/5524981411940';

const GALLERY_IMAGES: FooterGalleryItem[] = [
    { id: 'ig-1', src: '/ig-1.png', alt: 'Post do Instagram da Nuri Viagens 1', permalink: INSTAGRAM_URL },
    { id: 'ig-2', src: '/ig-2.png', alt: 'Post do Instagram da Nuri Viagens 2', permalink: INSTAGRAM_URL },
    { id: 'ig-3', src: '/ig-3.png', alt: 'Post do Instagram da Nuri Viagens 3', permalink: INSTAGRAM_URL },
    { id: 'ig-4', src: '/ig-4.png', alt: 'Post do Instagram da Nuri Viagens 4', permalink: INSTAGRAM_URL },
    { id: 'ig-5', src: '/ig-5.png', alt: 'Post do Instagram da Nuri Viagens 5', permalink: INSTAGRAM_URL },
    { id: 'ig-6', src: '/ig-6.png', alt: 'Post do Instagram da Nuri Viagens 6', permalink: INSTAGRAM_URL },
    { id: 'ig-7', src: '/ig-7.png', alt: 'Post do Instagram da Nuri Viagens 7', permalink: INSTAGRAM_URL },
    { id: 'ig-8', src: '/ig-8.png', alt: 'Post do Instagram da Nuri Viagens 8', permalink: INSTAGRAM_URL },
    { id: 'ig-9', src: '/ig-9.png', alt: 'Post do Instagram da Nuri Viagens 9', permalink: INSTAGRAM_URL },
    { id: 'ig-10', src: '/ig-10.png', alt: 'Post do Instagram da Nuri Viagens 10', permalink: INSTAGRAM_URL },
    { id: 'ig-11', src: '/ig-11.png', alt: 'Post do Instagram da Nuri Viagens 11', permalink: INSTAGRAM_URL },
    { id: 'ig-12', src: '/ig-12.png', alt: 'Post do Instagram da Nuri Viagens 12', permalink: INSTAGRAM_URL },
    { id: 'ig-13', src: '/ig-13.png', alt: 'Post do Instagram da Nuri Viagens 13', permalink: INSTAGRAM_URL },
    { id: 'ig-14', src: '/ig-14.png', alt: 'Post do Instagram da Nuri Viagens 14', permalink: INSTAGRAM_URL },
    { id: 'ig-15', src: '/ig-15.png', alt: 'Post do Instagram da Nuri Viagens 15', permalink: INSTAGRAM_URL },
];

const ACTIVE_PACKAGES: FooterLinkItem[] = [
    { label: 'VIP BLACK - 14 DIAS', href: '#pacotes' },
    { label: 'VIP PLUS - 10 DIAS', href: '#pacotes' },
    { label: 'BLACK SOLO', href: '#pacotes' },
    { label: 'PLUS SOLO', href: '#pacotes' },
    { label: 'ASSESSORIA VIP', href: '#pacotes' },
    { label: 'ASSINATURA VIP', href: '#pacotes' },
    { label: 'FAN MEETING EM SP', href: '#pacotes' },
];

const SITEMAP_LINKS: FooterLinkItem[] = [
    { label: 'INÍCIO', href: '#inicio' },
    { label: 'PACOTES', href: '#pacotes' },
    { label: 'SOBRE NÓS', href: '#sobre' },
    { label: 'DEPOIMENTOS', href: '#depoimentos' },
    { label: 'INSTAGRAM', href: INSTAGRAM_URL },
];

const CONTACT_LINKS: FooterLinkItem[] = [
    { label: '+55 (21) 998503052', href: 'tel:+5521998503052' },
    { label: 'WHATSAPP', href: createWhatsAppUrl() },
    { label: 'INSTAGRAM', href: INSTAGRAM_URL },
    { label: 'E-MAIL', href: 'mailto:contato@nuriviagens.com.br' },
];

const FooterStyled = styled.footer`
    width: 100%;
    max-width: 1920px;
    margin: 0 auto;
    padding:  0 48px 24px 48px;
    position: relative;
    background: var(--color-bg-light);
    overflow: hidden;
    scroll-margin-top: calc(var(--header-height, 84px) + 20px);

    @media (max-width: 768px) {
        padding: 0 24px 24px;
    }

    .footer__gallery-shell {
        position: relative;
        margin: 0 -48px;
        overflow: hidden;
    }

    .footer__gallery {
        width: 100%;
        display: block;
        overflow: hidden;
        background: rgba(251, 251, 251, 0.5);

        .swiper-wrapper {
            display: flex;
            transition-property: transform;
            box-sizing: content-box;
        }

        .swiper-slide {
            flex-shrink: 0;
            height: auto;
        }
    }

    .footer__gallery-item {
        width: 100%;
        height: 262px;
        overflow: hidden;

        @media (max-width: 768px) {
            height: 180px;
        }

        .footer__gallery-link {
            width: 100%;
            height: 100%;
            display: block;
        }

        > img,
        .footer__gallery-link > img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: center;
        }
    }

    .footer__instagram-badge {
        position: absolute;
        left: 50%;
        bottom: 0;
        transform: translateX(-50%);
        display: inline-flex;
        align-items: center;
        gap: 10px;
        background: var(--color-bg-light);
        border-radius: 12px 12px 0 0;
        padding: 8px 12px;
        box-shadow: 0 12px 26px rgba(0, 0, 0, 0.08);

        &-icon {
            width: 22px;
            height: 22px;
            color: #111;
            display: inline-flex;
            align-items: center;
            justify-content: center;

            > svg {
                width: 100%;
                height: 100%;
            }
        }

        &-label {
            font-family: var(--font-urbanist);
            font-size: 20px;
            line-height: 1;
            color: #111;
            letter-spacing: var(--letter-spacing-body);
            white-space: nowrap;
        }

        &-verified {
            width: 22px;
            height: 22px;
            border-radius: 999px;
            display: inline-flex;
            align-items: center;
            justify-content: center;

            > svg {
                width: 16px;
                height: 16px;
                color: #1778f2;
            }
        }
    }

    .footer__infos {
        margin-top: 50px;
        width: 100%;
        display: grid;
        grid-template-columns: minmax(220px, 1.3fr) repeat(3, minmax(160px, 1fr)) minmax(220px, 1.2fr);
        gap: 24px;

        @media (max-width: 768px) {
            grid-template-columns: 1fr;
        }
    }

    .footer__brand {
        display: flex;
        flex-direction: column;
        gap: 12px;

        &-logo {
            width: 112px;
            height: auto;

            @media (max-width: 768px) {
                width: 96px;
            }
        }

        &-description {
            font-size: 20px;
            line-height: 1.18;
            color: var(--color-gray-dark);
            max-width: 260px;
            font-family: var(--font-urbanist);
            letter-spacing: var(--letter-spacing-body);

            @media (max-width: 768px) {
                font-size: 18px;
            }
        }

        &-social-title {
            font-size: 20px;
            line-height: 1.1;
            color: var(--color-black);
            font-family: var(--font-urbanist);
            letter-spacing: var(--letter-spacing-body);
        }

        &-socials {
            display: inline-flex;
            align-items: center;
            gap: 10px;
        }

        &-social {
            width: 38px;
            height: 38px;
            border-radius: 12px;
            color: var(--color-primary);
            background: var(--color-white);
            display: inline-flex;
            align-items: center;
            justify-content: center;

            > svg {
                width: 20px;
                height: 20px;
            }
        }
    }

    .footer__column {
        display: flex;
        flex-direction: column;
        gap: 14px;

        &-title {
            margin: 0;
            font-size: 20px;
            line-height: 1;
            color: var(--color-primary);
            font-family: var(--font-urbanist);
            font-weight: 500;
            letter-spacing: var(--letter-spacing-body);
            text-transform: uppercase;

            @media (max-width: 768px) {
                font-size: 18px;
            }
        }

        &-list {
            display: flex;
            flex-direction: column;
            gap: 3px;
        }

        &-item {
            width: fit-content;
            font-family: var(--font-urbanist);
            font-size: 16px;
            line-height: 1.2;
            letter-spacing: var(--letter-spacing-body);
            color: var(--color-gray-dark);
            text-transform: uppercase;

            @media (max-width: 768px) {
                font-size: 16px;
            }
        }
    }

    .footer__location {
        margin-top: 6px;
        font-family: var(--font-urbanist);
        font-size: 16px;
        line-height: 1.2;
        letter-spacing: var(--letter-spacing-body);
        color: var(--color-gray-dark);
        text-transform: uppercase;
        max-width: 360px;
    }

    .footer__bottom {
        margin-top: 42px;
        border-top: 1px solid rgba(5, 5, 5, 0.12);
        padding-top: 18px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 20px;
        @media (max-width: 768px) {
            flex-direction: column;
            gap: 12px;
            align-items: center;
            justify-content: center;
        }

        &-text {
            font-family: var(--font-urbanist);
            font-size: 18px;
            line-height: 1.2;
            color: var(--color-gray-dark);
            letter-spacing: var(--letter-spacing-body);

            @media (max-width: 768px) {
                font-size: 16px;
                text-align: center;
            }
        }

        &-link {
            color: inherit;
            text-decoration: underline;
            text-underline-offset: 3px;
            text-decoration-thickness: 1px;
            transition: color 0.32s cubic-bezier(0.22, 1, 0.36, 1);

            &:hover,
            &:focus-visible {
                color: var(--color-primary);
            }
        }
    }
`;

export function Footer() {
    const footerRef = useRef<HTMLElement | null>(null);
    const gallerySwiperRef = useRef<SwiperInstance | null>(null);
    const [isAutoplayEnabled, setIsAutoplayEnabled] = useState(false);
    const loopedGalleryImages = GALLERY_IMAGES.length < 8 ? [...GALLERY_IMAGES, ...GALLERY_IMAGES] : GALLERY_IMAGES;

    useEffect(() => {
        const footerElement = footerRef.current;

        if (!footerElement || typeof IntersectionObserver === 'undefined') {
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                const [entry] = entries;

                if (!entry) {
                    return;
                }

                setIsAutoplayEnabled(entry.isIntersecting && entry.intersectionRatio >= 0.35);
            },
            {
                threshold: [0.2, 0.35, 0.62],
            },
        );

        observer.observe(footerElement);

        return () => {
            observer.disconnect();
        };
    }, []);

    useEffect(() => {
        const swiper = gallerySwiperRef.current;

        if (!swiper?.autoplay) {
            return;
        }

        if (isAutoplayEnabled) {
            swiper.autoplay.start();
            return;
        }

        swiper.autoplay.stop();
    }, [isAutoplayEnabled]);

    return (
        <FooterStyled id="contato" ref={footerRef}>
            <motion.div
                className="footer__gallery-shell"
                variants={revealSoft}
                initial="hidden"
                whileInView="visible"
                viewport={viewportReveal}
                transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1] }}
            >
                <Swiper
                    modules={[Autoplay, FreeMode]}
                    className="footer__gallery"
                    slidesPerView={5}
                    spaceBetween={2}
                    freeMode={{ enabled: true, momentum: true, sticky: false }}
                    autoplay={{
                        delay: 2200,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    loop={loopedGalleryImages.length > 5}
                    loopAdditionalSlides={Math.max(loopedGalleryImages.length, 10)}
                    speed={900}
                    grabCursor
                    breakpoints={{
                        0: { slidesPerView: 3 },
                        769: { slidesPerView: 5 },
                    }}
                    onSwiper={(swiperInstance) => {
                        gallerySwiperRef.current = swiperInstance;

                        if (!isAutoplayEnabled) {
                            swiperInstance.autoplay.stop();
                        }
                    }}
                >
                    {loopedGalleryImages.map((image, index) => (
                        <SwiperSlide key={`${image.id || image.src}-${index}`}>
                            <div className="footer__gallery-item">
                                <a href={image.permalink ?? INSTAGRAM_URL} target="_blank" rel="noreferrer" className="footer__gallery-link" aria-label={`Abrir post ${index + 1} do Instagram`}>
                                    <img src={image.src} alt={image.alt} />
                                </a>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="footer__instagram-badge" aria-label="Instagram da Nuri Viagens">
                    <span className="footer__instagram-badge-icon">
                        <InstagramLogoIcon weight="regular" />
                    </span>

                    <span className="footer__instagram-badge-label">@{INSTAGRAM_HANDLE}</span>

                    <span className="footer__instagram-badge-verified">
                        <SealCheckIcon weight="fill" />
                    </span>
                </a>
            </motion.div>

            <motion.div
                className="footer__infos"
                variants={sectionStagger}
                initial="hidden"
                whileInView="visible"
                viewport={viewportReveal}
            >
                <motion.div className="footer__brand" variants={revealUp}>
                    <img src="/logo-nuri-viagens-pink.svg" alt="Logo Nuri Viagens" className="footer__brand-logo" />

                    <p className="footer__brand-description">
                        Transformando a fantasia dos Doramas em momentos reais!
                    </p>

                    <p className="footer__brand-social-title">Siga nossas redes sociais</p>

                    <div className="footer__brand-socials">
                        <a
                            href={INSTAGRAM_URL}
                            target="_blank"
                            rel="noreferrer"
                            className="footer__brand-social"
                            aria-label="Instagram da Nuri Viagens"
                        >
                            <InstagramLogoIcon weight="regular" />
                        </a>

                        <a
                            href={createWhatsAppUrl()}
                            target="_blank"
                            rel="noreferrer"
                            className="footer__brand-social"
                            aria-label="WhatsApp da Nuri Viagens"
                        >
                            <WhatsappLogoIcon weight="regular" />
                        </a>
                    </div>
                </motion.div>

                <motion.div className="footer__column" variants={revealUp}>
                    <h3 className="footer__column-title">PACOTES ATIVOS</h3>
                    <div className="footer__column-list">
                        {ACTIVE_PACKAGES.map((item) => (
                            <a key={item.label} href={item.href} className="footer__column-item">
                                {item.label}
                            </a>
                        ))}
                    </div>
                </motion.div>

                <motion.div className="footer__column" variants={revealUp}>
                    <h3 className="footer__column-title">MAPA DO SITE</h3>
                    <div className="footer__column-list">
                        {SITEMAP_LINKS.map((item) => (
                            <a key={item.label} href={item.href} className="footer__column-item" target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noreferrer' : undefined}>
                                {item.label}
                            </a>
                        ))}
                    </div>
                </motion.div>

                <motion.div className="footer__column" variants={revealUp}>
                    <h3 className="footer__column-title">CONTATO</h3>
                    <div className="footer__column-list">
                        {CONTACT_LINKS.map((item) => (
                            <a key={item.label} href={item.href} className="footer__column-item" target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noreferrer' : undefined}>
                                {item.label}
                            </a>
                        ))}
                    </div>
                </motion.div>

                <motion.div className="footer__column" variants={revealUp}>
                    <h3 className="footer__column-title">LOCALIZAÇÃO</h3>
                    <p className="footer__location">
                        RUA VICENTE CARLOS COSTA - JARDIM ATLÂNTICO LESTE, MARICÁ - RJ, 24993-290
                    </p>
                </motion.div>
            </motion.div>

            <motion.div
                className="footer__bottom"
                variants={revealFade}
                initial="hidden"
                whileInView="visible"
                viewport={viewportReveal}
            >
                <p className="footer__bottom-text">2026 Todos os direitos reservados - Nuri Viagens LTDA 33.421.956/0001-16</p>
                <p className="footer__bottom-text">
                    Desenvolvido por{' '}
                    <a
                        href={ALEPH_WHATSAPP_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="footer__bottom-link"
                        aria-label="Falar com Aleph no WhatsApp"
                    >
                        Aleph
                    </a>
                </p>
            </motion.div>
        </FooterStyled>
    );
}

export default Footer;
