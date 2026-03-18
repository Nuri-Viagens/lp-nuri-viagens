import styled from '@emotion/styled';
import { AirplaneTiltIcon, CalendarCheckIcon } from '@phosphor-icons/react';
import { KeyboardEvent, ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

type CardPackageVariant = 'default' | 'dark';
type CardPackageLayout = 'default' | 'subscription';

const CardPackageContainer = styled.div<{ $variant: CardPackageVariant; $layout: CardPackageLayout }>`
	&.card-package {
    --card-bg: ${({ $variant }) => ($variant === 'dark' ? 'rgba(251, 251, 251, 0.98)' : 'var(--color-bg-light)')};
    --card-title-color: ${({ $variant }) => ($variant === 'dark' ? '#3f1f2f' : 'var(--color-black)')};
    --card-muted-text: ${({ $variant }) => ($variant === 'dark' ? 'rgba(63, 31, 47, 0.8)' : 'var(--color-gray-dark)')};
    --card-meta-main-bg: ${({ $variant }) => ($variant === 'dark' ? 'rgba(224, 135, 171, 0.2)' : 'var(--color-bg-dark)')};
    --card-meta-main-color: ${({ $variant }) => ($variant === 'dark' ? '#4a2236' : 'var(--color-white)')};
    --card-quality-bg: ${({ $variant }) => ($variant === 'dark' ? 'rgba(251, 251, 251, 0.94)' : '#F2CBCF20')};
    --card-quality-color: ${({ $variant }) => ($variant === 'dark' ? '#4a2236' : 'var(--color-gray-dark)')};
    --card-quality-icon: ${({ $variant }) => ($variant === 'dark' ? 'var(--color-primary)' : 'var(--color-primary)')};
    --card-divider: ${({ $variant }) => ($variant === 'dark' ? 'rgba(224, 135, 171, 0.28)' : 'rgba(5, 5, 5, 0.16)')};
    --card-cta-bg: ${({ $variant }) => ($variant === 'dark' ? 'var(--color-primary)' : 'var(--color-primary)')};
    --card-cta-color: ${({ $variant }) => ($variant === 'dark' ? 'var(--color-white)' : 'var(--color-white)')};
    --card-price-bg: ${({ $variant }) => ($variant === 'dark' ? 'rgba(251, 251, 251, 0.96)' : 'var(--color-bg-dark)')};
    --card-price-color: ${({ $variant }) => ($variant === 'dark' ? '#3f1f2f' : 'var(--color-white)')};
    --card-price-border: ${({ $variant }) => ($variant === 'dark' ? 'rgba(224, 135, 171, 0.42)' : 'transparent')};
    --card-tooltip-bg: ${({ $variant }) => ($variant === 'dark' ? 'rgba(56, 24, 39, 0.96)' : 'rgba(15, 15, 15, 0.96)')};
    --card-tooltip-color: ${({ $variant }) => ($variant === 'dark' ? 'var(--color-white)' : 'var(--color-white)')};
    --card-plan-border: ${({ $variant }) => ($variant === 'dark' ? 'rgba(224, 135, 171, 0.38)' : 'rgba(251, 251, 251, 0.28)')};
    --card-plan-color: ${({ $variant }) => ($variant === 'dark' ? '#4a2236' : 'var(--color-white)')};
    --card-plan-bg: ${({ $variant }) => ($variant === 'dark' ? 'rgba(251, 251, 251, 0.96)' : 'transparent')};
    --card-subscription-meta-main: ${({ $variant }) => ($variant === 'dark' ? '#4a2236' : 'rgba(251, 251, 251, 0.92)')};
    --card-subscription-meta-muted: ${({ $variant }) => ($variant === 'dark' ? 'rgba(74, 34, 54, 0.74)' : 'rgba(251, 251, 251, 0.46)')};
    --card-subscription-title-muted: ${({ $variant }) => ($variant === 'dark' ? 'rgba(74, 34, 54, 0.68)' : 'rgba(251, 251, 251, 0.46)')};
    --card-subscription-title-strong: ${({ $variant }) => ($variant === 'dark' ? '#4a2236' : 'var(--color-white)')};
    --card-outline: ${({ $layout, $variant }) => ($variant === 'dark' ? 'rgba(224, 135, 171, 0.42)' : ($layout === 'subscription' ? 'rgba(242, 203, 207, 0.78)' : 'transparent'))};

        display: flex;
        align-items: stretch;
        justify-content: flex-start;
        flex-direction: column;
        width: 100%;
        max-width: 100%;
        height: 100%;
        min-width: 0;
        position: relative;
        background-color: var(--card-bg);
        border-radius: 16px;
        border: 1px solid var(--card-outline);
        overflow: hidden;
        will-change: transform;
        transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.45s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.45s cubic-bezier(0.22, 1, 0.36, 1);

        @keyframes cardPackageShine {
            0%, 62% {
                transform: translateX(-165%) skewX(-22deg);
                opacity: 0;
            }

            70% {
                opacity: 0.2;
            }

            82% {
                opacity: 0.62;
            }

            95%, 100% {
                transform: translateX(170%) skewX(-22deg);
                opacity: 0;
            }
        }

        &:hover,
        &:focus-within {
            transform: scale(1.01);
            box-shadow: 0 22px 44px rgba(17, 14, 16, 0.2);
            border-color: rgba(224, 135, 171, 0.55);
        }

        &:hover .card-package__image,
        &:focus-within .card-package__image {
            transform: scale(1.055);
        }

        &:hover .card-package__media::after,
        &:focus-within .card-package__media::after {
            animation-duration: 2.25s;
            opacity: 0.92;
        }

        @media (prefers-reduced-motion: reduce) {
            transition: none;

            &:hover,
            &:focus-within {
                transform: none;
                box-shadow: none;
            }

            .card-package__image,
            .card-package__media::after {
                transition: none;
                animation: none !important;
            }
        }

        .card-package__ellipsis-wrap {
            position: relative;
            display: inline-flex;
            align-items: center;
            min-width: 0;
            max-width: 100%;
        }

        .card-package__ellipsis-wrap--interactive {
            .card-package__ellipsis-text {
                cursor: pointer;
            }
        }

        .card-package__ellipsis-text {
            min-width: 0;
            max-width: 100%;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

		.card-package__media {
            position: relative;
            width: 100%;
            height: 320px;
            overflow: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
            isolation: isolate;

            &::after {
                content: '';
                position: absolute;
                top: -22%;
                left: 0;
                width: 42%;
                height: 155%;
                z-index: 2;
                pointer-events: none;
                background: linear-gradient(
                    110deg,
                    rgba(255, 255, 255, 0) 0%,
                    rgba(255, 255, 255, 0.05) 34%,
                    rgba(255, 255, 255, 0.42) 50%,
                    rgba(255, 255, 255, 0.04) 66%,
                    rgba(255, 255, 255, 0) 100%
                );
                mix-blend-mode: screen;
                transform: translateX(-165%) skewX(-22deg);
                opacity: 0;
                animation: cardPackageShine 6.9s cubic-bezier(0.22, 1, 0.36, 1) infinite;
            }

			.card-package__image {
                width: calc(100% - 8px);
                height: calc(100% - 8px);
                border-radius: 16px;
                margin: 0 auto;
                object-fit: cover;
                position: absolute;
                z-index: 0;
                transition: transform 0.56s cubic-bezier(0.22, 1, 0.36, 1);
            }

			.card-package__overlay {
                position: absolute;
                width: 100%;
                display: flex;
                flex-direction: row;
                justify-content: space-between;
                align-items: flex-end;
                padding: 8px;
                bottom: 0;
                z-index: 3;

				.card-package__availability {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 6px;
                    padding: 2px 10px 2px 8px;
                    border-radius: 99px;
                    background-color: var(--color-primary);
                    color: var(--color-white);

					.card-package__availability-icon {
                        width: 18px;
                        height: 18px;

                        @media (max-width: 768px) {
                            width: 16px;
                            height: 16px;
                        }
					}

					.card-package__availability-text {
                        font-size: 14px;
                        font-weight: 500;
                        color: var(--color-white);
                        text-transform: uppercase;
                        letter-spacing: var(--letter-spacing-body);

                        @media (max-width: 768px) {
                            font-size: 14px;
                        }
					}
				}

				.card-package__price {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-direction: column;
                    background-color: var(--card-price-bg);
                    border: 1px solid var(--card-price-border);
                    padding: 8px 12px;
                    border-radius: 18px 18px 12px 18px;
                    color: var(--card-price-color);

					.card-package__price-prefix {
                        font-size: 12px;
                        font-weight: 500;
                        color: var(--card-price-color);
                        text-transform: uppercase;
                        letter-spacing: var(--letter-spacing-body);

                        @media (max-width: 768px) {
                            font-size: 10px;
                        }
                    }

					.card-package__price-value {
                        font-size: 32px;
                        font-weight: 600;
                        color: var(--card-price-color);
                        line-height: 100%;

                        @media (max-width: 768px) {
                            font-size: 26px;
                        }

                        > b {
                            font-size: 14px;
                            font-weight: 400;

                            @media (max-width: 768px) {
                                font-size: 12px;
                            }
                        }
                    }
				}
			}
		}

		.card-package__content {
            width: 100%;
            display: flex;
            flex-direction: column;
        align-items: stretch;
        justify-content: flex-start;
        flex: 1;

			.card-package__meta {
                display: flex;
                align-items: center;
                justify-content: space-between;
                width: 100%;
                padding: 18px 24px 8px 24px;
                gap: 12px;

                @media (max-width: 768px) {
                    padding: 16px 18px 8px 18px;
                }

				.card-package__meta-item {
                    display: flex;
                    align-items: center;
                    justify-content: flex-start;
                    gap: 8px;
                    min-width: 0;
                    max-width: 100%;
                    color: var(--card-muted-text);

                    & > svg {
                        flex-shrink: 0;
                    }

                    .card-package__ellipsis-wrap {
                        flex: 1;
                    }

                    &:nth-child(1){
                        width: fit-content;
                        padding: 4px 14px;
                        border-radius: 999px;
                        background-color: var(--card-meta-main-bg);
                        color: var(--card-meta-main-color);
                    }

                    &:nth-child(2) {
                        flex: 0 1 auto;
                        max-width: 46%;
                    }
				}
			}

			.card-package__title {
                width: 100%;
                padding: 12px 24px;
                font-size: 32px;
                font-weight: 500;
                color: var(--card-title-color);
                line-height: 100%;
                letter-spacing: var(--letter-spacing-body);
                font-family: var(--font-urbanist);

                @media (max-width: 768px) {
                    font-size: 24px;
                    padding: 12px 18px;
                }

                > span {
                    color: var(--card-muted-text);
                }
			}

			.card-package__qualities {
                width: 100%;
                padding: 24px 24px;
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 8px;
                border-top: 0.4px solid var(--card-divider);

                @media (max-width: 768px) {
                    padding: 24px 18px;
                }

				.card-package__quality-item {
                    display: flex;
                    align-items: center;
                    justify-content: flex-start;
                    width: fit-content;
                    max-width: 100%;
                    min-width: 0;
                    padding: 2px 10px;
                    border-radius: 99px;
                    gap: 6px;
                    background-color: var(--card-quality-bg);
                    
					.card-package__quality-icon {
                        width: 18px;
                        height: 18px;
                        color: var(--card-quality-icon);

                        & > svg {
                            width: 100%;
                            height: 100%;
                        }
					}

                    .card-package__ellipsis-wrap {
                        flex: 1;
                    }

					.card-package__quality-text {
                        color: var(--card-quality-color);
                        font-size: 16px;
                        font-weight: 400;
					}
				}
			}

            .card-package__plan-grid {
                width: 100%;
                padding: 24px 24px;
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 8px;
                border-top: 0.4px solid var(--card-divider);

                @media (max-width: 768px) {
                    padding: 24px 18px;
                }

                .card-package__plan-item {
                    min-width: 0;
                    border: 1px solid var(--card-plan-border);
                    background-color: var(--card-plan-bg);
                    border-radius: 14px;
                    padding: 10px 8px 12px 8px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-direction: column;
                    text-align: center;
                    gap: 8px;
                    color: var(--card-plan-color);

                    .card-package__plan-label {
                        min-width: 0;
                        font-size: 14px;
                        line-height: 1.05;
                        font-weight: 500;
                        letter-spacing: var(--letter-spacing-body);
                    }

                    .card-package__plan-value {
                        display: inline-flex;
                        align-items: baseline;
                        justify-content: center;
                        gap: 0;
                        white-space: nowrap;

                        > b {
                            font-size: 16px;
                            font-weight: 500;
                            line-height: 1;
                            letter-spacing: var(--letter-spacing-body);
                        }

                        > small {
                            font-size: 32px;
                            font-weight: 300;
                            line-height: 0.95;
                            letter-spacing: var(--letter-spacing-body);
                        }

                        @media (max-width: 768px) {
                            > b {
                                font-size: 14px;
                            }

                            > small {
                                font-size: 28px;
                            }
                        }
                    }
                }
            }

			.card-package__cta {
                width: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 4px 4px;
                margin-top: auto;

				.card-package__button {
                    width: 100%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    text-align: center;
                    padding: 18px;
                    border-radius: 14px;
                    gap: 12px;
                    background-color: var(--card-cta-bg);

					.card-package__button-icon {
                        width: 24px;
                        height: 24px;
                        line-height: 0;
                        color: var(--card-cta-color);
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;

                        > svg {
                            width: 100%;
                            height: 100%;
                        }

                        @media (max-width: 768px) {
                            width: 20px;
                            height: 20px;
                        }
					}

					.card-package__button-text {
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        line-height: 1;
                        text-align: center;
                        color: var(--card-cta-color);
                        font-size: 20px;
                        font-weight: 600;
                        letter-spacing: var(--letter-spacing-body);
                        font-family: var(--font-urbanist);

                        .text-reveal {
                            display: inline-grid;
                            place-items: center;
                        }
					}
				}
			}
		}

        &.card-package--subscription {
            .card-package__price {
                padding: 10px 14px;
            }

            .card-package__price-prefix {
                text-transform: none;
                letter-spacing: 0;
            }

            .card-package__meta {
                .card-package__meta-item {
                    &:nth-child(1) {
                        width: auto;
                        padding: 0;
                        border-radius: 0;
                        background-color: transparent;
                        color: var(--card-subscription-meta-main);
                    }

                    &:nth-child(2) {
                        max-width: 52%;
                        color: var(--card-subscription-meta-muted);
                    }
                }
            }

            .card-package__title {
                color: var(--card-subscription-title-muted);
                letter-spacing: calc(var(--letter-spacing-body) - 0.02em);

                > strong {
                    color: var(--card-subscription-title-strong);
                    font-weight: 700;
                }

                @media (max-width: 768px) {
                    font-size: 24px;
                }
            }

            .card-package__cta {
                padding: 6px;

                .card-package__button {
                    border-radius: 14px;
                    padding: 20px;
                }
            }
        }
	}
`;

export type CardPackageQualityItem = {
    id: string | number;
    icon: ReactNode;
    text: string;
};

export type CardPackageInstallmentOption = {
    id: string | number;
    label: string;
    installmentCount: number | string;
    installmentValue: string;
};

type CardPackageProps = {
    imageSrc: string;
    imageAlt?: string;
    availabilityIcon: ReactNode;
    availabilityText?: string;
    pricePrefix?: string;
    installmentCount: number | string;
    installmentValue: string;
    citiesText: string;
    dateText: string;
    packageTitle: ReactNode;
    qualities?: CardPackageQualityItem[];
    installmentOptions?: CardPackageInstallmentOption[];
    ctaIcon: ReactNode;
    ctaText: string;
    variant?: CardPackageVariant;
    layout?: CardPackageLayout;
    onCtaClick?: () => void;
};

type EllipsisPopupTextProps = {
    text: string;
    textClassName?: string;
};

function EllipsisPopupText({ text, textClassName }: EllipsisPopupTextProps) {
    const wrapperRef = useRef<HTMLSpanElement>(null);
    const textRef = useRef<HTMLSpanElement>(null);
    const [isOpen, setIsOpen] = useState(false);
    const [isTruncated, setIsTruncated] = useState(false);
    const [isTouchPointer, setIsTouchPointer] = useState(false);
    const [isClient, setIsClient] = useState(false);
    const [popupData, setPopupData] = useState<{
        top: number;
        left: number;
        maxWidth: number;
        openUpward: boolean;
        backgroundColor: string;
        textColor: string;
        borderColor: string;
    } | null>(null);

    const updatePopupPosition = useCallback(() => {
        const wrapperElement = wrapperRef.current;

        if (!wrapperElement) {
            return;
        }

        const viewportPadding = 12;
        const rect = wrapperElement.getBoundingClientRect();
        const maxWidth = Math.max(120, Math.min(320, window.innerWidth - viewportPadding * 2));
        const estimatedHeight = 74;
        const shouldOpenUpward =
            rect.bottom + 8 + estimatedHeight > window.innerHeight - viewportPadding &&
            rect.top - 8 > estimatedHeight;
        const maxLeft = window.innerWidth - maxWidth - viewportPadding;
        const left =
            maxLeft > viewportPadding
                ? Math.min(Math.max(rect.left, viewportPadding), maxLeft)
                : viewportPadding;
        const computedStyles = window.getComputedStyle(wrapperElement);
        const backgroundColor = computedStyles.getPropertyValue('--card-tooltip-bg').trim() || 'rgba(15, 15, 15, 0.96)';
        const textColor = computedStyles.getPropertyValue('--card-tooltip-color').trim() || '#fbfbfb';
        const borderColor = computedStyles.getPropertyValue('--card-divider').trim() || 'rgba(5, 5, 5, 0.16)';

        setPopupData({
            top: shouldOpenUpward ? rect.top - 8 : rect.bottom + 8,
            left,
            maxWidth,
            openUpward: shouldOpenUpward,
            backgroundColor,
            textColor,
            borderColor,
        });
    }, []);

    useEffect(() => {
        setIsClient(true);
    }, []);

    useEffect(() => {
        const mediaQuery = window.matchMedia('(hover: none), (pointer: coarse)');

        const updatePointerMode = () => {
            setIsTouchPointer(mediaQuery.matches);
        };

        updatePointerMode();

        if (typeof mediaQuery.addEventListener === 'function') {
            mediaQuery.addEventListener('change', updatePointerMode);

            return () => {
                mediaQuery.removeEventListener('change', updatePointerMode);
            };
        }

        mediaQuery.addListener(updatePointerMode);

        return () => {
            mediaQuery.removeListener(updatePointerMode);
        };
    }, []);

    useEffect(() => {
        const textElement = textRef.current;

        if (!textElement) {
            return;
        }

        const updateTruncation = () => {
            setIsTruncated(textElement.scrollWidth > textElement.clientWidth + 1);
        };

        updateTruncation();

        window.addEventListener('resize', updateTruncation);

        const resizeObserver = typeof ResizeObserver !== 'undefined'
            ? new ResizeObserver(updateTruncation)
            : null;

        resizeObserver?.observe(textElement);

        return () => {
            window.removeEventListener('resize', updateTruncation);
            resizeObserver?.disconnect();
        };
    }, [text]);

    useEffect(() => {
        if (!isTruncated) {
            setIsOpen(false);
        }
    }, [isTruncated]);

    useEffect(() => {
        if (!isOpen || !isTruncated) {
            setPopupData(null);
            return;
        }

        updatePopupPosition();

        window.addEventListener('resize', updatePopupPosition);
        window.addEventListener('scroll', updatePopupPosition, true);

        return () => {
            window.removeEventListener('resize', updatePopupPosition);
            window.removeEventListener('scroll', updatePopupPosition, true);
        };
    }, [isOpen, isTruncated, updatePopupPosition]);

    useEffect(() => {
        if (!isTouchPointer || !isOpen) {
            return;
        }

        const handleOutsidePointer = (event: PointerEvent) => {
            if (!wrapperRef.current?.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('pointerdown', handleOutsidePointer);

        return () => {
            document.removeEventListener('pointerdown', handleOutsidePointer);
        };
    }, [isTouchPointer, isOpen]);

    const openByHover = () => {
        if (!isTouchPointer && isTruncated) {
            setIsOpen(true);
        }
    };

    const closeByHover = () => {
        if (!isTouchPointer) {
            setIsOpen(false);
        }
    };

    const toggleByTap = () => {
        if (isTouchPointer && isTruncated) {
            setIsOpen((previousState) => !previousState);
        }
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLSpanElement>) => {
        if (!isTruncated) {
            return;
        }

        if (event.key === 'Escape') {
            setIsOpen(false);
            return;
        }

        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();

            if (isTouchPointer) {
                setIsOpen((previousState) => !previousState);
            } else {
                setIsOpen(true);
            }
        }
    };

    const wrapperClassName = [
        'card-package__ellipsis-wrap',
        isTruncated ? 'card-package__ellipsis-wrap--interactive' : '',
        isOpen ? 'card-package__ellipsis-wrap--open' : '',
    ]
        .filter(Boolean)
        .join(' ');

    const textClass = ['card-package__ellipsis-text', textClassName]
        .filter(Boolean)
        .join(' ');

    const popupNode =
        isClient && isOpen && isTruncated && popupData
            ? createPortal(
                <span
                    className="card-package__ellipsis-popup"
                    style={{
                        position: 'fixed',
                        zIndex: 9999,
                        top: popupData.top,
                        left: popupData.left,
                        transform: popupData.openUpward ? 'translateY(calc(-100% - 4px))' : 'none',
                        width: 'max-content',
                        maxWidth: popupData.maxWidth,
                        padding: '8px 10px',
                        borderRadius: '10px',
                        border: `1px solid ${popupData.borderColor}`,
                        boxShadow: '0 10px 22px rgba(0, 0, 0, 0.18)',
                        backgroundColor: popupData.backgroundColor,
                        color: popupData.textColor,
                        fontSize: '14px',
                        lineHeight: '1.25',
                        letterSpacing: 'var(--letter-spacing-body)',
                        whiteSpace: 'normal',
                        overflowWrap: 'anywhere',
                        pointerEvents: 'none',
                    }}
                    aria-hidden={!isOpen}
                >
                    {text}
                </span>,
                document.body,
            )
            : null;

    return (
        <span
            ref={wrapperRef}
            className={wrapperClassName}
            onMouseEnter={openByHover}
            onMouseLeave={closeByHover}
            onClick={toggleByTap}
            onKeyDown={handleKeyDown}
            role={isTruncated ? 'button' : undefined}
            tabIndex={isTruncated ? 0 : undefined}
            aria-expanded={isTruncated ? isOpen : undefined}
        >
            <span ref={textRef} className={textClass}>
                {text}
            </span>

            {popupNode}
        </span>
    );
}

export function CardPackage({
    imageSrc,
    imageAlt = 'Pacote de viagem',
    availabilityIcon,
    availabilityText = 'disponível',
    pricePrefix = 'a partir de',
    installmentCount,
    installmentValue,
    citiesText,
    dateText,
    packageTitle,
    qualities = [],
    installmentOptions = [],
    ctaIcon,
    ctaText,
    variant = 'default',
    layout = 'default',
    onCtaClick,
}: CardPackageProps) {
    const hasInstallmentGrid = layout === 'subscription' && installmentOptions.length > 0;

    return (
        <CardPackageContainer
            className={`card-package ${layout === 'subscription' ? 'card-package--subscription' : ''}`}
            $variant={variant}
            $layout={layout}
        >
            <div className="card-package__media">
                <img src={imageSrc} alt={imageAlt} className="card-package__image" />

                <div className="card-package__overlay">
                    <div className="card-package__availability">
                        <span className="card-package__availability-icon">{availabilityIcon}</span>
                        <span className="card-package__availability-text">{availabilityText}</span>
                    </div>

                    <div className="card-package__price">
                        <small className="card-package__price-prefix">{pricePrefix}</small>
                        <strong className="card-package__price-value">
                            <b>{installmentCount}x</b>R${installmentValue}
                        </strong>
                    </div>
                </div>
            </div>

            <div className="card-package__content">
                <div className="card-package__meta">
                    <div className="card-package__meta-item">
                        <AirplaneTiltIcon />
                        <EllipsisPopupText text={citiesText} />
                    </div>

                    <div className="card-package__meta-item">
                        <CalendarCheckIcon />
                        <EllipsisPopupText text={dateText} />
                    </div>
                </div>

                <h3 className="card-package__title">{packageTitle}</h3>

                {hasInstallmentGrid ? (
                    <div className="card-package__plan-grid">
                        {installmentOptions.map((option) => (
                            <div key={option.id} className="card-package__plan-item">
                                <EllipsisPopupText text={option.label} textClassName="card-package__plan-label" />
                                <span className="card-package__plan-value">
                                    <b>{option.installmentCount}x</b>
                                    <small>R${option.installmentValue}</small>
                                </span>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="card-package__qualities">
                        {qualities.map((quality) => (
                            <div key={quality.id} className="card-package__quality-item">
                                <span className="card-package__quality-icon">{quality.icon}</span>
                                <EllipsisPopupText text={quality.text} textClassName="card-package__quality-text" />
                            </div>
                        ))}
                    </div>
                )}

                <div className="card-package__cta">
                    <button type="button" className="card-package__button button-hover-reveal" onClick={onCtaClick}>
                        <span className="card-package__button-icon button-hover-reveal__icon">{ctaIcon}</span>
                        <span className="card-package__button-text">
                            <span className="text-reveal">
                                <span className="text-reveal__inner">{ctaText}</span>
                                <span className="text-reveal__clone" aria-hidden="true">{ctaText}</span>
                            </span>
                        </span>
                    </button>
                </div>
            </div>
        </CardPackageContainer>
    );
}

export default CardPackage;
