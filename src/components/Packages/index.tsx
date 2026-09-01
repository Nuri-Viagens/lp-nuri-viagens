'use client';

import styled from '@emotion/styled';
import { AirplaneIcon, AirplaneTiltIcon, CalendarCheckIcon, CheckIcon, CreditCardIcon, MapTrifoldIcon, SketchLogoIcon, UserCircleCheckIcon } from '@phosphor-icons/react';
import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import CardPackage, { type CardPackageInstallmentOption, type CardPackageQualityItem } from '../Card/CardPackage';
import { revealSoft, revealUp, sectionStagger, viewportReveal } from '../animationPresets';
import Text from '../Text';
import { buildPackageWhatsAppMessage, openWhatsApp } from '@/utils/whatsapp';

type PackageCardData = {
    id: string;
    imageSrc: string;
    imageAlt: string;
    availabilityIcon: ReactNode;
    availabilityText: string;
    pricePrefix?: string;
    installmentCount: number;
    installmentValue: string;
    citiesText: string;
    dateText: string;
    packageTitle: ReactNode;
    qualities: CardPackageQualityItem[];
    installmentOptions?: CardPackageInstallmentOption[];
    ctaIcon: ReactNode;
    ctaText: string;
    variant?: 'default' | 'dark';
    layout?: 'default' | 'subscription';
};

const PACKAGES_DATA: PackageCardData[] = [
    {
        id: 'vip-plus',
        imageSrc: '/seul.png',
        imageAlt: 'Paisagem da Coreia do Sul para o pacote Vip Plus',
        availabilityIcon: <CheckIcon weight="regular" />,
        availabilityText: 'DISPONÍVEL',
        installmentCount: 24,
        installmentValue: '1083,33',
        citiesText: 'Seul, Busan e Ilha de Nami',
        dateText: '10 Noites',
        packageTitle: (
            <>
                <strong>Pacote Vip Plus</strong> - Coreia do Sul 10 Noites
            </>
        ),
        qualities: [
            { id: 'vip-plus-q1', icon: <CalendarCheckIcon />, text: '10 Noites' },
            { id: 'vip-plus-q2', icon: <MapTrifoldIcon />, text: 'Passeios incríveis' },
            { id: 'vip-plus-q3', icon: <AirplaneIcon />, text: 'Passagem inclusa' },
            { id: 'vip-plus-q4', icon: <UserCircleCheckIcon />, text: 'Guia' },
            { id: 'vip-plus-q5', icon: <UserCircleCheckIcon />, text: 'Seguro viagem' },
            { id: 'vip-plus-q6', icon: <MapTrifoldIcon />, text: 'Hotel incluso' },
            { id: 'vip-plus-q7', icon: <CreditCardIcon />, text: 'T-Money' },
            { id: 'vip-plus-q8', icon: <MapTrifoldIcon />, text: 'Internet' },
            { id: 'vip-plus-q9', icon: <CalendarCheckIcon />, text: 'Café da manhã' },
            { id: 'vip-plus-q10', icon: <UserCircleCheckIcon />, text: 'K-ETA' },
        ],
        ctaIcon: <AirplaneTiltIcon weight="regular" />,
        ctaText: 'ESCOLHER PACOTE',
    },
    {
        id: 'black-solo',
        imageSrc: '/busan.png',
        imageAlt: 'Paisagem da Coreia do Sul para o pacote Black Solo',
        availabilityIcon: <CheckIcon weight="regular" />,
        availabilityText: 'DISPONÍVEL',
        installmentCount: 24,
        installmentValue: '1083,33',
        citiesText: 'Seul, Busan e Jeju',
        dateText: '14 Noites',
        packageTitle: (
            <>
                <strong>Pacote Black Solo</strong> - Coreia do Sul 14 Dias
            </>
        ),
        qualities: [
            { id: 'black-solo-q1', icon: <MapTrifoldIcon />, text: 'Passeios incríveis' },
            { id: 'black-solo-q2', icon: <MapTrifoldIcon />, text: 'Roteiro' },
            { id: 'black-solo-q3', icon: <AirplaneIcon />, text: 'Passagem inclusa' },
            { id: 'black-solo-q4', icon: <CalendarCheckIcon />, text: '14 Noites' },
            { id: 'black-solo-q5', icon: <UserCircleCheckIcon />, text: 'Seguro viagem' },
            { id: 'black-solo-q6', icon: <MapTrifoldIcon />, text: 'Hotel incluso' },
            { id: 'black-solo-q7', icon: <CreditCardIcon />, text: 'T-Money' },
            { id: 'black-solo-q8', icon: <MapTrifoldIcon />, text: 'Internet' },
            { id: 'black-solo-q9', icon: <CalendarCheckIcon />, text: 'Café da manhã' },
            { id: 'black-solo-q10', icon: <UserCircleCheckIcon />, text: 'K-ETA' },
        ],
        ctaIcon: <AirplaneTiltIcon weight="regular" />,
        ctaText: 'ESCOLHER PACOTE',
    },
    {
        id: 'plus-solo',
        imageSrc: '/ilha-de-nami.jpeg',
        imageAlt: 'Paisagem da Coreia do Sul para o pacote Plus Solo',
        availabilityIcon: <CheckIcon weight="regular" />,
        availabilityText: 'DISPONÍVEL',
        installmentCount: 24,
        installmentValue: '1000,00',
        citiesText: 'Seul, Busan e Ilha de Nami',
        dateText: '10 Noites',
        packageTitle: (
            <>
                <strong>Pacote Plus Solo</strong> - Coreia do Sul 10 Noites
            </>
        ),
        qualities: [
            { id: 'plus-solo-q1', icon: <CalendarCheckIcon />, text: '10 Noites' },
            { id: 'plus-solo-q2', icon: <MapTrifoldIcon />, text: 'Passeios incríveis' },
            { id: 'plus-solo-q3', icon: <MapTrifoldIcon />, text: 'Roteiro' },
            { id: 'plus-solo-q4', icon: <AirplaneIcon />, text: 'Passagem inclusa' },
            { id: 'plus-solo-q5', icon: <UserCircleCheckIcon />, text: 'Seguro viagem' },
            { id: 'plus-solo-q6', icon: <MapTrifoldIcon />, text: 'Hotel incluso' },
            { id: 'plus-solo-q7', icon: <CreditCardIcon />, text: 'T-Money' },
            { id: 'plus-solo-q8', icon: <MapTrifoldIcon />, text: 'Internet' },
            { id: 'plus-solo-q9', icon: <CalendarCheckIcon />, text: 'Café da manhã' },
            { id: 'plus-solo-q10', icon: <UserCircleCheckIcon />, text: 'K-ETA' },
        ],
        ctaIcon: <AirplaneTiltIcon weight="regular" />,
        ctaText: 'ESCOLHER PACOTE',
    },
    {
        id: 'vip-black',
        imageSrc: '/jeju.png',
        imageAlt: 'Paisagem urbana da Coreia do Sul para o pacote Vip Black',
        availabilityIcon: <CheckIcon weight="regular" />,
        availabilityText: 'DISPONÍVEL',
        installmentCount: 24,
        installmentValue: '1166,66',
        citiesText: 'Seul, Busan e Jeju',
        dateText: '14 Noites',
        packageTitle: (
            <>
                <strong>Pacote Vip Black</strong> - Coreia do Sul 14 Noites
            </>
        ),
        qualities: [
            { id: 'vip-black-q1', icon: <CalendarCheckIcon />, text: '14 Noites' },
            { id: 'vip-black-q2', icon: <MapTrifoldIcon />, text: 'Passeios incríveis' },
            { id: 'vip-black-q3', icon: <UserCircleCheckIcon />, text: 'Guia' },
            { id: 'vip-black-q4', icon: <AirplaneIcon />, text: 'Passagem inclusa' },
            { id: 'vip-black-q5', icon: <UserCircleCheckIcon />, text: 'Seguro viagem' },
            { id: 'vip-black-q6', icon: <MapTrifoldIcon />, text: 'Hotel incluso' },
            { id: 'vip-black-q7', icon: <CreditCardIcon />, text: 'T-Money' },
            { id: 'vip-black-q8', icon: <MapTrifoldIcon />, text: 'Internet' },
            { id: 'vip-black-q9', icon: <CalendarCheckIcon />, text: 'Café da manhã' },
            { id: 'vip-black-q10', icon: <UserCircleCheckIcon />, text: 'K-ETA' },
        ],
        ctaIcon: <AirplaneTiltIcon weight="regular" />,
        ctaText: 'ESCOLHER PACOTE',
    },
    {
        id: 'assinatura-vip',
        imageSrc: '/Assinaturavip.png',
        imageAlt: 'Paisagem para a assinatura vip da Nuri Viagens',
        availabilityIcon: <CheckIcon weight="regular" />,
        availabilityText: 'DISPONÍVEL',
        pricePrefix: 'A partir de:',
        installmentCount: 48,
        installmentValue: '541,66',
        citiesText: 'Necessário verificar',
        dateText: 'máx. 14 noites',
        packageTitle: (
            <>
                <strong>Assinatura Vip</strong>
                <span> - Prazos maiores, parcelas menores</span>
            </>
        ),
        qualities: [],
        installmentOptions: [
            { id: 'assessoria-plan-1', label: 'Pacote Vip Black', installmentCount: 48, installmentValue: '625,00' },
            { id: 'assessoria-plan-2', label: 'Pacote Vip Plus', installmentCount: 48, installmentValue: '583,33' },
            { id: 'assessoria-plan-3', label: 'Pacote Black Solo', installmentCount: 48, installmentValue: '583,33' },
            { id: 'assessoria-plan-4', label: 'Pacote Plus Solo', installmentCount: 48, installmentValue: '541,66' },
        ],
        ctaIcon: <SketchLogoIcon weight="regular" />,
        ctaText: 'ESCOLHER ASSINATURA',
        variant: 'dark',
        layout: 'subscription',
    },
    {
        id: 'assessoria-vip',
        imageSrc: '/AssessoriaVip.png',
        imageAlt: 'Paisagem para a assessoria vip da Nuri Viagens',
        availabilityIcon: <CheckIcon weight="regular" />,
        availabilityText: 'DISPONÍVEL',
        installmentCount: 12,
        installmentValue: '85,00',
        citiesText: 'Autonomia',
        dateText: 'Você decide',
        packageTitle: (
            <>
                <strong>Assessoria Vip</strong> - Exclusividade da Nuri Viagens
            </>
        ),
        qualities: [
            { id: 'assessoria-q1', icon: <MapTrifoldIcon />, text: 'Roteiro' },
            { id: 'assessoria-q2', icon: <MapTrifoldIcon />, text: 'Sugestão de passeios' },
            { id: 'assessoria-q3', icon: <AirplaneIcon />, text: 'Assessoria aérea' },
            { id: 'assessoria-q4', icon: <UserCircleCheckIcon />, text: 'Reunião' },
            { id: 'assessoria-q5', icon: <UserCircleCheckIcon />, text: 'Seguro viagem' },
            { id: 'assessoria-q6', icon: <UserCircleCheckIcon />, text: 'Super dicas' },
            { id: 'assessoria-q7', icon: <MapTrifoldIcon />, text: 'Preenchimento do K-ETA' },
            { id: 'assessoria-q8', icon: <CreditCardIcon />, text: 'Cotação de seguro' },
            { id: 'assessoria-q9', icon: <CalendarCheckIcon />, text: 'Quanto tempo quiser' },
            { id: 'assessoria-q10', icon: <UserCircleCheckIcon />, text: 'Suporte Nuri Viagens' },
        ],
        ctaIcon: <MapTrifoldIcon weight="regular" />,
        ctaText: 'ESCOLHER ASSINATURA',
        variant: 'dark',
    },
    {
        id: 'fan-meeting',
        imageSrc: '/saopaulo.jpeg',
        imageAlt: 'Paisagem urbana para o pacote Fan Meeting em São Paulo',
        availabilityIcon: <CheckIcon weight="regular" />,
        availabilityText: 'ESGOTANDO',
        installmentCount: 3,
        installmentValue: '233,33',
        citiesText: 'Liberdade, Bom Retiro e Av. Paulista',
        dateText: '2 Noites',
        packageTitle: (
            <>
                <strong>Pacote Fan Meeting</strong> - São Paulo
            </>
        ),
        qualities: [
            { id: 'fan-meeting-q1', icon: <CalendarCheckIcon />, text: '2 Noites' },
            { id: 'fan-meeting-q2', icon: <MapTrifoldIcon />, text: 'Ônibus ida e volta' },
            { id: 'fan-meeting-q3', icon: <UserCircleCheckIcon />, text: 'Passeio guiado' },
            { id: 'fan-meeting-q4', icon: <CreditCardIcon />, text: 'Kit lanche (ida)' },
            { id: 'fan-meeting-q5', icon: <MapTrifoldIcon />, text: 'Sorteios de brindes' },
            { id: 'fan-meeting-q6', icon: <CalendarCheckIcon />, text: 'Hotel 1 diária e meia' },
            { id: 'fan-meeting-q7', icon: <UserCircleCheckIcon />, text: 'Água liberada no ônibus' },
            { id: 'fan-meeting-q8', icon: <MapTrifoldIcon />, text: 'Pulseiras de descontos' },
            { id: 'fan-meeting-q9', icon: <CalendarCheckIcon />, text: 'Café da manhã' },
            { id: 'fan-meeting-q10', icon: <AirplaneIcon />, text: '2 horas de karaokê' },
        ],
        ctaIcon: <AirplaneTiltIcon weight="regular" />,
        ctaText: 'ESCOLHER PACOTE',
    },
];

const PACKAGE_SEQUENCE = ['vip-black', 'vip-plus', 'black-solo', 'plus-solo', 'assinatura-vip', 'assessoria-vip', 'fan-meeting'] as const;

const PACKAGE_WHATSAPP_TITLES: Record<string, string> = {
    'vip-black': 'Pacote Vip Black - Coreia do Sul 14 Noites',
    'vip-plus': 'Pacote Vip Plus - Coreia do Sul 10 Noites',
    'black-solo': 'Pacote Black Solo - Coreia do Sul 14 Dias',
    'plus-solo': 'Pacote Plus Solo - Coreia do Sul 10 Noites',
    'assinatura-vip': 'Assinatura Vip - Nuri Viagens',
    'assessoria-vip': 'Assessoria Vip - Nuri Viagens',
    'fan-meeting': 'Pacote Fan Meeting - São Paulo',
};

const ORDERED_PACKAGES: PackageCardData[] = PACKAGE_SEQUENCE
    .map((id) => PACKAGES_DATA.find((item) => item.id === id))
    .filter((item): item is PackageCardData => Boolean(item));

const PackagesContainer = styled.section`
    width: 100%;
    max-width: 1920px;
    margin: 0 auto;
    padding: 48px 48px;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    gap: 48px;

    @media (max-width: 768px) {
        padding: 32px 24px;
        gap: 32px;
    }

    & .pacotes__bg {
        width: 100vw;
        position: absolute;
        left: 50%;
        top: 400px;
        transform: translateX(-50%);
        height: 100%;
        background: var(--color-primary-light);

    }

    & .pacotes__texts {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        max-width: 700px;
        position: relative;

        @media (max-width: 768px) {
            max-width: 100%;
        }

        &-absolute {
            text-align: center;
            justify-content: center;
            white-space: nowrap;
            position: absolute;
            left: 50%;
            top: 0%;
            transform: translate(-50%, -50%);
            z-index: -1;
        }

        &-absolute-text {
            text-align: center;
            font-size: 72px;
            opacity: 0.05;

            @media (max-width: 768px) {
                font-size: 48px;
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
    }

    & .pacotes__list {
        width: 100%;
        display: grid;
        align-items: stretch;
        justify-content: center;
        grid-template-columns: repeat(3, 1fr);
        grid-auto-rows: 1fr;
        gap: 16px;

        > .pacotes__item {
            height: 100%;

            > .card-package {
                height: 100%;
            }
        }

        > .card-package {
            height: 100%;
        }

        @media (max-width: 768px) {
            grid-template-columns: 1fr;
        }
    }
`;

export function Packages() {
    const handlePackageSelection = (packageItem: PackageCardData) => {
        const packageTitle = PACKAGE_WHATSAPP_TITLES[packageItem.id] ?? 'pacote da Nuri Viagens';
        const whatsappMessage = buildPackageWhatsAppMessage({
            packageName: packageTitle,
            destinations: packageItem.citiesText,
            duration: packageItem.dateText,
            installment: `${packageItem.installmentCount}x de R$${packageItem.installmentValue}`,
        });

        openWhatsApp(whatsappMessage);
    };

    return (
        <PackagesContainer id="pacotes">
            <div className='pacotes__bg'>

            </div>
            <motion.aside
                className='pacotes__texts'
                variants={sectionStagger}
                initial='hidden'
                whileInView='visible'
                viewport={viewportReveal}
            >
                <motion.div className='pacotes__texts-absolute' variants={revealSoft}>
                    <Text variant="korean" className="pacotes__texts-absolute-text">
                        꿈의 여행
                    </Text>
                </motion.div>
                <motion.div variants={revealUp}>
                    <Text variant='h2' className='pacotes__texts-title'>
                        Encontre a <strong>viagem</strong> que combina com você
                    </Text>
                </motion.div>
            </motion.aside>
            <main className='pacotes__list'>
                {ORDERED_PACKAGES.map((packageItem, index) => (
                    <motion.div
                        key={packageItem.id}
                        className='pacotes__item'
                        initial={{ opacity: 0, y: 38, scale: 0.96 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={viewportReveal}
                        transition={{
                            duration: 0.82,
                            delay: index * 0.06,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        style={{ willChange: 'transform' }}
                    >
                        <CardPackage
                            imageSrc={packageItem.imageSrc}
                            imageAlt={packageItem.imageAlt}
                            availabilityIcon={packageItem.availabilityIcon}
                            availabilityText={packageItem.availabilityText}
                            pricePrefix={packageItem.pricePrefix}
                            installmentCount={packageItem.installmentCount}
                            installmentValue={packageItem.installmentValue}
                            citiesText={packageItem.citiesText}
                            dateText={packageItem.dateText}
                            packageTitle={packageItem.packageTitle}
                            qualities={packageItem.qualities}
                            installmentOptions={packageItem.installmentOptions}
                            ctaIcon={packageItem.ctaIcon}
                            ctaText={packageItem.ctaText}
                            variant={packageItem.variant}
                            layout={packageItem.layout}
                            onCtaClick={() => handlePackageSelection(packageItem)}
                        />
                    </motion.div>
                ))}
            </main>
        </PackagesContainer>
    );
}

export default Packages;
