'use client';

import styled from '@emotion/styled';
import gsap from 'gsap';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { type ReactNode, useEffect, useRef, useState, type SVGProps } from 'react';

type NavItem = {
    name: string;
    href: string;
};

const config = {
    colors: {
        headerBg: '#fbfbfb',
        headerBgOpen: '#E087AB',
        sidebarBg: '#E087AB',
        text: '#050505',
        textOpen: '#fbfbfb',
        navItem: '#fbfbfb',
        footerText: '#eaeaea',
        borderLight: '#cdcdcd',
        borderDark: '#F2CBCF',
        sidebarBorder: '#F2CBCF',
        contactBtnBorder: '#fbfbfb',
    },
    fonts: {
        primary: 'var(--font-dm-sans)',
        copyright: 'var(--font-urbanist)',
    },
    letterSpacing: {
        tight: '-0.02em',
        default: '-0.04em',
    },
    logos: {
        dark: '/logo-nuri-viagens-black.svg',
        light: '/logo-nuri-viagens-white.svg',
        alt: 'Logo da Nuri Viagens',
        width: 100,
        height: 44,
        widthMobile: 88,
    },
    texts: {
        menuOpen: 'Menu',
        menuClose: 'Fechar',
        contactButton: 'Pacotes',
        sidebarContact: 'Entrar em contato',
        address: 'Nuri Viagens — experiências autênticas para viver a Coreia do Sul.',
        copyright: '© 2026 Nuri Viagens. Todos os direitos reservados.',
    },
    nav: [
        { name: 'Início', href: '#inicio' },
        { name: 'Qualidades', href: '#qualidades' },
        { name: 'Pacotes', href: '#pacotes' },
        { name: 'Sobre', href: '#sobre' },
        { name: 'Depoimentos', href: '#depoimentos' },
        { name: 'Contato', href: '#contato' },
    ] as NavItem[],
    links: {
        home: '#inicio',
        contactButton: '#pacotes',
        sidebarContact: '#contato',
    },
    sizes: {
        maxWidth: 1920,
        headerPadding: '12px 48px',
        headerPaddingMobile: '12px 24px',
        menuFontSize: 16,
        navFontSize: 48,
        navFontSizeMobile: 42,
        footerFontSize: 20,
        footerFontSizeMobile: 16,
        copyrightFontSize: 16,
        copyrightFontSizeMobile: 14,
        contactFontSize: 16,
        contactFontSizeMobile: 14,
        arrowSize: 32,
        arrowSizeMobile: 28,
        navGap: 24,
        navGapMobile: 18,
    },
    ArrowIcon: ({ width = 20, height = 15, ...props }: SVGProps<SVGSVGElement> & { width?: number; height?: number }) => (
        <svg viewBox="-0.5 -0.5 20 15" fill="none" xmlns="http://www.w3.org/2000/svg" width={width} height={height} {...props}>
            <path d="M11.071 0C11.071 0.742 11.804 1.85 12.546 2.78C13.5 3.98 14.64 5.027 15.947 5.826C16.927 6.425 18.115 7 19.071 7M19.071 7C18.115 7 16.926 7.575 15.947 8.174C14.64 8.974 13.5 10.021 12.546 11.219C11.804 12.15 11.071 13.26 11.071 14M19.071 7L-5.72205e-06 7" stroke="currentColor" />
        </svg>
    ),
};

type TextRevealProps = {
    children: ReactNode;
    className?: string;
};

const TextReveal = ({ children, className }: TextRevealProps) => (
    <span className={`text-reveal${className ? ` ${className}` : ''}`}>
        <span className="text-reveal__inner">{children}</span>
        <span className="text-reveal__clone" aria-hidden="true">
            {children}
        </span>
    </span>
);

const HeaderContainer = styled.header`
  position: fixed;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  align-items: center;
  width: 100%;
  padding: ${config.sizes.headerPadding};
  box-shadow: 0 0.4px 0 0 ${config.colors.borderLight};
  max-width: ${config.sizes.maxWidth}px;
    left: 0;
    right: 0;
  top: 0;
    margin: 0 auto;
  z-index: 100;
  background: ${config.colors.headerBg};

  @media (max-width: 768px) {
    padding: ${config.sizes.headerPaddingMobile};
    grid-template-columns: 1fr 1fr;
    direction: rtl;
  }

  .text-reveal {
    display: inline-grid;
    overflow: hidden;
    clip-path: inset(0);
    line-height: 1;
    vertical-align: top;
  }

  .text-reveal__inner,
  .text-reveal__clone {
    grid-area: 1 / 1;
    display: inline-block;
    line-height: inherit;
    will-change: transform;
  }

  .text-reveal__clone {
    transform: translateY(110%);
  }

  .header__button-menu {
    border: none;
    background: transparent;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 6px;
    justify-self: start;

    @media (max-width: 768px) {
      justify-self: right;
    }

    > svg {
      width: 16px;
      height: 16px;
    }

    .header__menu-text-wrapper {
      display: inline-grid;
      overflow: hidden;
      clip-path: inset(0);
      line-height: 1;

      > span {
        grid-area: 1 / 1;
        display: inline-block;
        font-family: ${config.fonts.primary};
        font-size: ${config.sizes.menuFontSize}px;
        font-weight: 500;
        letter-spacing: ${config.letterSpacing.tight};
        text-transform: uppercase;
        color: ${config.colors.text};
        line-height: 1;
      }

      > span:last-child {
        transform: translateY(110%);
      }
    }
  }

  .header__logo-wrapper {
    position: relative;
    justify-self: center;
    width: ${config.logos.width}px;
    height: ${config.logos.height}px;
    cursor: pointer;
    border: none;
    background: transparent;
    padding: 0;

    @media (max-width: 768px) {
      justify-self: end;
      width: ${config.logos.widthMobile}px;
    }
  }

  .header__image {
    position: absolute;
    inset: 0;

    &--white {
      opacity: 0;
    }
  }

  .header__logo-image {
    object-fit: contain;
    object-position: center;
  }

  .header__button-contact {
    border: none;
    background: transparent;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    justify-self: end;
    gap: 12px;
    color: ${config.colors.text};

    @media (max-width: 768px) {
      display: none;
    }

    > svg {
      width: 18px;
      height: 18px;
      color: inherit;
      will-change: transform;
    }

    .header__contact-text {
      font-family: ${config.fonts.primary};
      font-size: ${config.sizes.contactFontSize}px;
      font-weight: 500;
      letter-spacing: ${config.letterSpacing.tight};
      text-transform: uppercase;
      color: inherit;
      line-height: 1;
    }
  }
`;

const MenuIcon = styled.svg`
  overflow: visible;

  .menu-line {
    stroke: ${config.colors.text};
    stroke-width: 1.5;
    stroke-linecap: round;
  }
`;

const SidebarStyled = styled.aside`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100dvh;
  padding-top: var(--header-height, 80px);
  z-index: 99;
  background: ${config.colors.sidebarBg};
  display: flex;
  flex-direction: column;
  will-change: clip-path;
  clip-path: inset(0 0 100% 0);
  pointer-events: none;

  .text-reveal {
    display: inline-grid;
    overflow: hidden;
    clip-path: inset(0);
    line-height: 1;
    vertical-align: top;
  }

  .text-reveal__inner,
  .text-reveal__clone {
    grid-area: 1 / 1;
    display: inline-block;
    line-height: inherit;
    will-change: transform;
  }

  .text-reveal__clone {
    transform: translateY(110%);
  }

  .sidebar__nav {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: ${config.sizes.navGap}px;
    width: 100%;
    height: 100%;
    list-style: none;
    margin: 0;
    padding: 0;

    @media (max-width: 768px) {
      gap: ${config.sizes.navGapMobile}px;
      align-items: flex-start;
      padding: 24px;
    }

    &-item {
      display: flex;
      align-items: center;
      gap: 0;
      font-family: ${config.fonts.primary};
      font-size: ${config.sizes.navFontSize}px;
      font-weight: 500;
      color: ${config.colors.navItem};
      letter-spacing: ${config.letterSpacing.default};
      cursor: pointer;
      line-height: 1;
      opacity: 0;
      transform: translateY(40px);

      @media (max-width: 768px) {
        font-size: ${config.sizes.navFontSizeMobile}px;
      }

      .sidebar__nav-label {
        text-transform: uppercase;
      }

      .sidebar__nav-arrow {
        display: inline-flex;
        overflow: hidden;
        width: 0;
        margin-left: 0;

        svg {
          flex-shrink: 0;
          width: ${config.sizes.arrowSize}px;
          height: ${config.sizes.arrowSize}px;
          color: ${config.colors.navItem};

          @media (max-width: 768px) {
            width: ${config.sizes.arrowSizeMobile}px;
            height: ${config.sizes.arrowSizeMobile}px;
          }
        }
      }
    }
  }

  .sidebar__container {
    width: 100%;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    box-shadow: 0 -0.4px 0 0 ${config.colors.sidebarBorder};
    opacity: 0;
    transform: translateY(20px);

    @media (max-width: 768px) {
      flex-direction: column;
      gap: 24px;
      box-shadow: none;
    }

    &-address {
      padding: 48px;
      display: flex;
      flex-direction: column;
      gap: 16px;
      align-items: flex-start;
      justify-content: flex-end;

      @media (max-width: 768px) {
        padding: 24px;
        width: 100%;
      }

      &-text {
        color: ${config.colors.footerText};
        font-size: ${config.sizes.footerFontSize}px;
        max-width: 440px;
        letter-spacing: ${config.letterSpacing.default};
        line-height: 1.2;
        font-family: ${config.fonts.primary};
        margin: 0;

        @media (max-width: 768px) {
          font-size: ${config.sizes.footerFontSizeMobile}px;
          max-width: 280px;
        }
      }

      button {
        padding: 6px 2px;
        border: none;
        border-bottom: 2px solid ${config.colors.contactBtnBorder};
        color: ${config.colors.textOpen};
        background: transparent;
        font-family: ${config.fonts.primary};
        font-size: ${config.sizes.contactFontSize}px;
        font-weight: 500;
        letter-spacing: ${config.letterSpacing.tight};
        text-transform: uppercase;
        line-height: 1;
        cursor: pointer;

        @media (max-width: 768px) {
          font-size: ${config.sizes.contactFontSizeMobile}px;
        }
      }
    }

    &-copyright {
      padding: 24px 48px;
      display: flex;
      align-items: center;
      justify-content: flex-end;

      @media (max-width: 768px) {
        padding: 24px;
        width: 100%;
        justify-content: flex-start;
        box-shadow: 0 -0.4px 0 0 ${config.colors.sidebarBorder};
      }

      &-text {
        color: ${config.colors.footerText};
        font-size: ${config.sizes.copyrightFontSize}px;
        letter-spacing: ${config.letterSpacing.default};
        font-family: ${config.fonts.copyright};
        line-height: 1.2;
        margin: 0;

        @media (max-width: 768px) {
          font-size: ${config.sizes.copyrightFontSizeMobile}px;
        }
      }
    }
  }
`;

export function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const router = useRouter();

    const headerRef = useRef<HTMLElement>(null);
    const sidebarRef = useRef<HTMLElement>(null);
    const navItemsRef = useRef<Array<HTMLLIElement | null>>([]);
    const bottomContainerRef = useRef<HTMLDivElement>(null);
    const line1Ref = useRef<SVGLineElement>(null);
    const line2Ref = useRef<SVGLineElement>(null);
    const line3Ref = useRef<SVGLineElement>(null);
    const menuTextRef = useRef<HTMLSpanElement>(null);
    const closeTextRef = useRef<HTMLSpanElement>(null);
    const logoBlackRef = useRef<HTMLDivElement>(null);
    const logoWhiteRef = useRef<HTMLDivElement>(null);
    const contactBtnRef = useRef<HTMLButtonElement>(null);
    const sidebarContactBtnRef = useRef<HTMLButtonElement>(null);
    const isAnimatingRef = useRef(false);
    const scrollYRef = useRef(0);
    const wasMenuOpenRef = useRef(false);
    const pendingNavigationRef = useRef<string | null>(null);

    const { ArrowIcon } = config;

    const getNavItems = () => navItemsRef.current.filter((item): item is HTMLLIElement => item !== null);

    const getTextRevealParts = (container: ParentNode | null) => {
        const inner = container?.querySelector('.text-reveal__inner') as HTMLElement | null;
        const clone = container?.querySelector('.text-reveal__clone') as HTMLElement | null;

        return { inner, clone };
    };

    const setTextRevealState = (container: ParentNode | null, isActive: boolean) => {
        const { inner, clone } = getTextRevealParts(container);

        if (!inner || !clone) {
            return;
        }

        gsap.set(inner, { y: isActive ? '-110%' : '0%' });
        gsap.set(clone, { y: isActive ? '0%' : '110%' });
    };

    const animateTextRevealState = (container: ParentNode | null, isActive: boolean, duration = 0.42) => {
        const { inner, clone } = getTextRevealParts(container);

        if (!inner || !clone) {
            return;
        }

        gsap.to(inner, {
            y: isActive ? '-110%' : '0%',
            duration,
            ease: 'power3.inOut',
            overwrite: 'auto',
        });

        gsap.to(clone, {
            y: isActive ? '0%' : '110%',
            duration,
            ease: 'power3.inOut',
            overwrite: 'auto',
        });
    };

    const getNavItemParts = (item: HTMLLIElement) => {
        const { inner, clone } = getTextRevealParts(item);
        const arrow = item.querySelector('.sidebar__nav-arrow') as HTMLElement | null;
        const arrowSvg = arrow?.querySelector('svg') as SVGElement | null;

        return { inner, clone, arrow, arrowSvg };
    };

    const animateNavItemHoverState = (item: HTMLLIElement, isHovering: boolean, duration = 0.42) => {
        const { inner, clone, arrow, arrowSvg } = getNavItemParts(item);

        if (inner && clone) {
            animateTextRevealState(item, isHovering, duration);
        }

        if (arrow && arrowSvg) {
            gsap.to(arrow, {
                width: isHovering ? config.sizes.arrowSize : 0,
                marginLeft: isHovering ? 16 : 0,
                duration,
                ease: 'power3.inOut',
                overwrite: 'auto',
            });

            gsap.to(arrowSvg, {
                xPercent: isHovering ? 0 : -100,
                duration,
                ease: 'power3.inOut',
                overwrite: 'auto',
            });
        }
    };

    const handleNavItemHover = (index: number, isHovering: boolean) => {
        if (isAnimatingRef.current || !isOpen) {
            return;
        }

        const item = navItemsRef.current[index];
        if (!item) {
            return;
        }

        animateNavItemHoverState(item, isHovering);
    };

    const animateHeaderContactButtonState = (isActive: boolean, duration = 0.42) => {
        const button = contactBtnRef.current;
        if (!button) {
            return;
        }

        animateTextRevealState(button, isActive, duration);

        const arrow = button.querySelector('svg') as SVGElement | null;
        if (arrow) {
            gsap.to(arrow, {
                x: isActive ? 4 : 0,
                duration,
                ease: 'power3.inOut',
                overwrite: 'auto',
            });
        }
    };

    const handleHeaderContactHover = (isHovering: boolean) => {
        if (isAnimatingRef.current) {
            return;
        }

        animateHeaderContactButtonState(isHovering);
    };

    const handleHeaderContactClick = () => {
        if (isAnimatingRef.current) {
            return;
        }

        animateHeaderContactButtonState(true, 0.26);
        gsap.delayedCall(0.2, () => {
            handleNavigation(config.links.contactButton);
            animateHeaderContactButtonState(false, 0.32);
        });
    };

    const handleSidebarContactHover = (isHovering: boolean) => {
        if (isAnimatingRef.current || !isOpen) {
            return;
        }

        animateTextRevealState(sidebarContactBtnRef.current, isHovering);
    };

    const handleSidebarContactClick = () => {
        if (isAnimatingRef.current || !isOpen) {
            return;
        }

        animateTextRevealState(sidebarContactBtnRef.current, true, 0.26);
        gsap.delayedCall(0.18, () => {
            pendingNavigationRef.current = config.links.sidebarContact;
            closeMenu();
        });
    };

    const updateHeaderHeight = () => {
        if (!headerRef.current) {
            return;
        }

        const height = headerRef.current.offsetHeight;
        document.documentElement.style.setProperty('--header-height', `${height}px`);
    };

    const getHeaderOffset = () => {
        const cssHeaderHeight = Number.parseFloat(
            getComputedStyle(document.documentElement).getPropertyValue('--header-height'),
        );
        const measuredHeaderHeight = headerRef.current?.offsetHeight ?? 0;

        return measuredHeaderHeight || cssHeaderHeight || 0;
    };

    const scrollToHashTarget = (href: string) => {
        const target = document.querySelector<HTMLElement>(href);

        if (!target) {
            return;
        }

        const headerOffset = getHeaderOffset();
        const targetTop = target.getBoundingClientRect().top + window.scrollY - headerOffset - 8;

        window.scrollTo({
            top: Math.max(targetTop, 0),
            behavior: 'smooth',
        });

        if (window.location.hash !== href) {
            window.history.replaceState(null, '', href);
        }
    };

    const handleNavigation = (href: string) => {
        if (href.startsWith('#')) {
            if (window.location.pathname !== '/') {
                router.push(`/${href}`);
                return;
            }

            scrollToHashTarget(href);
            return;
        }

        router.push(href);
    };

    const setClosedVisualState = () => {
        const header = headerRef.current;
        const sidebar = sidebarRef.current;
        const line1 = line1Ref.current;
        const line2 = line2Ref.current;
        const line3 = line3Ref.current;
        const menuText = menuTextRef.current;
        const closeText = closeTextRef.current;
        const logoBlack = logoBlackRef.current;
        const logoWhite = logoWhiteRef.current;
        const contactBtn = contactBtnRef.current;

        if (!header || !sidebar || !line1 || !line2 || !line3 || !menuText || !closeText || !logoBlack || !logoWhite || !contactBtn) {
            return;
        }

        gsap.set(line1, { attr: { x1: 0, y1: 2, x2: 18, y2: 2 } });
        gsap.set(line2, { opacity: 1 });
        gsap.set(line3, { attr: { x1: 0, y1: 14, x2: 18, y2: 14 } });

        gsap.set(menuText, { y: '0%', color: config.colors.text });
        gsap.set(closeText, { y: '110%', color: config.colors.text });

        gsap.set(sidebar, { clipPath: 'inset(0 0 100% 0)', pointerEvents: 'none' });
        gsap.set(header, {
            backgroundColor: config.colors.headerBg,
            boxShadow: `0 0.4px 0 0 ${config.colors.borderLight}`,
        });

        gsap.set([line1, line2, line3], { stroke: config.colors.text });
        gsap.set(logoBlack, { opacity: 1 });
        gsap.set(logoWhite, { opacity: 0 });
        gsap.set(contactBtn, { color: config.colors.text });
        gsap.set(contactBtn.querySelector('svg'), { x: 0 });
        gsap.set(getNavItems(), { y: 40, opacity: 0 });
        gsap.set(bottomContainerRef.current, { y: 20, opacity: 0 });

        setTextRevealState(contactBtn, false);
        setTextRevealState(sidebarContactBtnRef.current, false);

        getNavItems().forEach((item) => {
            const { inner, clone, arrow, arrowSvg } = getNavItemParts(item);

            if (inner && clone) {
                setTextRevealState(item, false);
            }

            if (arrow && arrowSvg) {
                gsap.set(arrow, { width: 0, marginLeft: 0 });
                gsap.set(arrowSvg, { xPercent: -100 });
            }
        });
    };

    const openMenu = () => {
        if (isAnimatingRef.current) {
            return;
        }

        const line1 = line1Ref.current;
        const line2 = line2Ref.current;
        const line3 = line3Ref.current;
        const menuText = menuTextRef.current;
        const closeText = closeTextRef.current;
        const sidebar = sidebarRef.current;
        const header = headerRef.current;
        const logoBlack = logoBlackRef.current;
        const logoWhite = logoWhiteRef.current;
        const contactBtn = contactBtnRef.current;

        if (!line1 || !line2 || !line3 || !menuText || !closeText || !sidebar || !header || !logoBlack || !logoWhite || !contactBtn) {
            return;
        }

        isAnimatingRef.current = true;
        setIsOpen(true);

        gsap.set(sidebar, { pointerEvents: 'auto' });

        gsap.timeline({
            defaults: { duration: 0.5, ease: 'power3.inOut' },
            onComplete: () => {
                isAnimatingRef.current = false;
            },
        })
            .to(line2, { opacity: 0, duration: 0.15 }, 0)
            .to(line1, { attr: { x1: 2, y1: 2, x2: 16, y2: 14 } }, 0)
            .to(line3, { attr: { x1: 2, y1: 14, x2: 16, y2: 2 } }, 0)
            .to(menuText, { y: '-110%', duration: 0.4, ease: 'power3.inOut' }, 0)
            .fromTo(closeText, { y: '110%' }, { y: '0%', duration: 0.4, ease: 'power3.inOut' }, 0)
            .to(sidebar, { clipPath: 'inset(0 0 0% 0)', duration: 0.6, ease: 'power3.inOut' }, 0)
            .to(header, { backgroundColor: config.colors.headerBgOpen, boxShadow: `0 0.4px 0 0 ${config.colors.borderDark}`, duration: 0.5 }, 0)
            .to([line1, line2, line3], { stroke: config.colors.textOpen, duration: 0.4 }, 0.1)
            .to([menuText, closeText], { color: config.colors.textOpen, duration: 0.4 }, 0.1)
            .to(logoBlack, { opacity: 0, duration: 0.3 }, 0.1)
            .to(logoWhite, { opacity: 1, duration: 0.3 }, 0.2)
            .to(contactBtn, { color: config.colors.textOpen, duration: 0.4 }, 0.1)
            .to(getNavItems(), { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.07 }, 0.25)
            .to(bottomContainerRef.current, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }, 0.5);
    };

    const closeMenu = () => {
        if (isAnimatingRef.current) {
            return;
        }

        const line1 = line1Ref.current;
        const line2 = line2Ref.current;
        const line3 = line3Ref.current;
        const menuText = menuTextRef.current;
        const closeText = closeTextRef.current;
        const sidebar = sidebarRef.current;
        const header = headerRef.current;
        const logoBlack = logoBlackRef.current;
        const logoWhite = logoWhiteRef.current;
        const contactBtn = contactBtnRef.current;

        if (!line1 || !line2 || !line3 || !menuText || !closeText || !sidebar || !header || !logoBlack || !logoWhite || !contactBtn) {
            return;
        }

        isAnimatingRef.current = true;
        setIsOpen(false);

        gsap.timeline({
            defaults: { duration: 0.5, ease: 'power3.inOut' },
            onComplete: () => {
                gsap.set(sidebar, { pointerEvents: 'none' });
                isAnimatingRef.current = false;
            },
        })
            .to(getNavItems(), { y: -20, opacity: 0, duration: 0.3, ease: 'power3.in', stagger: 0.03 }, 0)
            .to(bottomContainerRef.current, { y: -10, opacity: 0, duration: 0.25, ease: 'power3.in' }, 0)
            .to(line1, { attr: { x1: 0, y1: 2, x2: 18, y2: 2 } }, 0)
            .to(line3, { attr: { x1: 0, y1: 14, x2: 18, y2: 14 } }, 0)
            .to(line2, { opacity: 1, duration: 0.15 }, 0.2)
            .to(closeText, { y: '-110%', duration: 0.4, ease: 'power3.inOut' }, 0)
            .fromTo(menuText, { y: '110%' }, { y: '0%', duration: 0.4, ease: 'power3.inOut' }, 0)
            .to(sidebar, { clipPath: 'inset(0 0 100% 0)', duration: 0.6, ease: 'power3.inOut' }, 0)
            .to(header, { backgroundColor: config.colors.headerBg, boxShadow: `0 0.4px 0 0 ${config.colors.borderLight}`, duration: 0.5 }, 0)
            .to([line1, line2, line3], { stroke: config.colors.text, duration: 0.4 }, 0.1)
            .to([menuText, closeText], { color: config.colors.text, duration: 0.4 }, 0.1)
            .to(logoWhite, { opacity: 0, duration: 0.3 }, 0.1)
            .to(logoBlack, { opacity: 1, duration: 0.3 }, 0.2)
            .to(contactBtn, { color: config.colors.text, duration: 0.4 }, 0.1)
            .set(getNavItems(), { y: 40, opacity: 0 })
            .set(bottomContainerRef.current, { y: 20, opacity: 0 });
    };

    const navigateTo = (href: string, index: number) => {
        if (isAnimatingRef.current) {
            return;
        }

        const li = navItemsRef.current[index];
        if (!li) {
            pendingNavigationRef.current = href;
            closeMenu();
            return;
        }

        const { inner, clone, arrow, arrowSvg } = getNavItemParts(li);

        const timeline = gsap.timeline({
            onStart: () => {
                isAnimatingRef.current = true;
            },
            onComplete: () => {
                pendingNavigationRef.current = href;
                setClosedVisualState();
                setIsOpen(false);
                isAnimatingRef.current = false;
            },
        });

        if (inner && clone) {
            timeline.to(inner, { y: '-110%', duration: 0.4, ease: 'power3.inOut' }, 0).to(clone, { y: '0%', duration: 0.4, ease: 'power3.inOut' }, 0);
        }

        if (arrow && arrowSvg) {
            timeline
                .to(arrow, { width: config.sizes.arrowSize, marginLeft: 16, duration: 0.4, ease: 'power3.inOut' }, 0)
                .to(arrowSvg, { xPercent: 0, duration: 0.4, ease: 'power3.inOut' }, 0);
        }

        timeline
            .to(getNavItems(), { opacity: 0, duration: 0.3, ease: 'power3.in' }, 0.35)
            .to(bottomContainerRef.current, { opacity: 0, duration: 0.2, ease: 'power3.in' }, 0.35);
    };

    const toggle = () => {
        if (isOpen) {
            closeMenu();
            return;
        }
        openMenu();
    };

    useEffect(() => {
        updateHeaderHeight();
        setClosedVisualState();

        window.addEventListener('resize', updateHeaderHeight);
        return () => {
            window.removeEventListener('resize', updateHeaderHeight);
            document.body.style.position = '';
            document.body.style.top = '';
            document.body.style.width = '';
            document.body.style.overflow = '';
        };
    }, []);

    useEffect(() => {
        if (isOpen) {
            scrollYRef.current = window.scrollY;
            document.body.style.position = 'fixed';
            document.body.style.top = `-${scrollYRef.current}px`;
            document.body.style.width = '100%';
            document.body.style.overflow = 'hidden';
            wasMenuOpenRef.current = true;
            return;
        }

        if (!wasMenuOpenRef.current) {
            return;
        }

        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        document.body.style.overflow = '';
        window.scrollTo(0, scrollYRef.current);
        wasMenuOpenRef.current = false;

        const pendingHref = pendingNavigationRef.current;
        if (!pendingHref) {
            return;
        }

        pendingNavigationRef.current = null;

        requestAnimationFrame(() => {
            handleNavigation(pendingHref);
        });
    }, [isOpen]);

    return (
        <>
            <HeaderContainer ref={headerRef}>
                <button className="header__button-menu" onClick={toggle} type="button" aria-expanded={isOpen} aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}>
                    <MenuIcon width="18" height="16" viewBox="0 0 18 16" fill="none" aria-hidden="true">
                        <line ref={line1Ref} className="menu-line" x1="0" y1="2" x2="18" y2="2" />
                        <line ref={line2Ref} className="menu-line" x1="0" y1="8" x2="18" y2="8" />
                        <line ref={line3Ref} className="menu-line" x1="0" y1="14" x2="18" y2="14" />
                    </MenuIcon>

                    <span className="header__menu-text-wrapper">
                        <span ref={menuTextRef}>{config.texts.menuOpen}</span>
                        <span ref={closeTextRef}>{config.texts.menuClose}</span>
                    </span>
                </button>

                <button className="header__logo-wrapper" onClick={() => handleNavigation(config.links.home)} type="button" aria-label="Ir para início">
                    <div ref={logoBlackRef} className="header__image header__image--black">
                        <Image src={config.logos.dark} alt={config.logos.alt} fill className="header__logo-image" sizes="(max-width: 768px) 88px, 100px" priority />
                    </div>
                    <div ref={logoWhiteRef} className="header__image header__image--white">
                        <Image src={config.logos.light} alt={config.logos.alt} fill className="header__logo-image" sizes="(max-width: 768px) 88px, 100px" priority />
                    </div>
                </button>

                <button
                    className="header__button-contact"
                    ref={contactBtnRef}
                    onMouseEnter={() => handleHeaderContactHover(true)}
                    onMouseLeave={() => handleHeaderContactHover(false)}
                    onFocus={() => handleHeaderContactHover(true)}
                    onBlur={() => handleHeaderContactHover(false)}
                    onClick={handleHeaderContactClick}
                    type="button"
                >
                    <TextReveal className="header__contact-text">
                        <span>{config.texts.contactButton}</span>
                    </TextReveal>
                    <ArrowIcon width={16} height={16} aria-hidden="true" />
                </button>
            </HeaderContainer>

            <SidebarStyled ref={sidebarRef}>
                <ul className="sidebar__nav">
                    {config.nav.map((item, index) => (
                        <li
                            className="sidebar__nav-item"
                            key={item.href}
                            ref={(element) => {
                                navItemsRef.current[index] = element;
                            }}
                            onMouseEnter={() => handleNavItemHover(index, true)}
                            onMouseLeave={() => handleNavItemHover(index, false)}
                            onFocus={() => handleNavItemHover(index, true)}
                            onBlur={() => handleNavItemHover(index, false)}
                            onClick={() => navigateTo(item.href, index)}
                        >
                            <TextReveal>
                                <span className="sidebar__nav-label">{item.name}</span>
                            </TextReveal>

                            <span className="sidebar__nav-arrow">
                                <ArrowIcon aria-hidden="true" />
                            </span>
                        </li>
                    ))}
                </ul>

                <div className="sidebar__container" ref={bottomContainerRef}>
                    <div className="sidebar__container-address">
                        <p className="sidebar__container-address-text">{config.texts.address}</p>

                        <button
                            type="button"
                            ref={sidebarContactBtnRef}
                            onMouseEnter={() => handleSidebarContactHover(true)}
                            onMouseLeave={() => handleSidebarContactHover(false)}
                            onFocus={() => handleSidebarContactHover(true)}
                            onBlur={() => handleSidebarContactHover(false)}
                            onClick={handleSidebarContactClick}
                        >
                            <TextReveal>
                                <span>{config.texts.sidebarContact}</span>
                            </TextReveal>
                        </button>
                    </div>

                    <div className="sidebar__container-copyright">
                        <p className="sidebar__container-copyright-text">{config.texts.copyright}</p>
                    </div>
                </div>
            </SidebarStyled>
        </>
    );
}

export default Header;