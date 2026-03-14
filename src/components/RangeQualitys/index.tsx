'use client';

import styled from '@emotion/styled';
import { AirplaneIcon, CreditCardIcon, MapTrifoldIcon, UserCircleCheckIcon } from '@phosphor-icons/react';
import { motion } from 'framer-motion';
import { revealSoft, viewportReveal } from '../animationPresets';

const RangeQualitysContainer = styled.section`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  width: 100%;
  padding: 48px 48px;
  gap: 24px;
  max-width: 1920px;
  margin: 0 auto;
  scroll-margin-top: calc(var(--header-height, 84px) + 20px);

  @media (max-width: 768px) {
    flex-direction: column;
    padding: 32px 24px;
    gap: 24px;
  }

  .quality__item {
    display: flex;
    align-items: flex-start;
    justify-content: center;
    gap: 16px;

    @media (max-width: 768px) {
      gap: 12px;
    }

    > svg {
      width: 48px;
      height: auto;
      flex-shrink: 0;

      @media (max-width: 768px) {
        width: 48px;
      }
    }

    &-texts {
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 8px;

      @media (max-width: 768px) {
        gap: 4px;
      }

      > h3 {
        font-size: 20px;
        font-weight: 500;
        color: var(--color-black);

        @media (max-width: 768px) {
          font-size: 18px;
        }

        > strong {
          font-weight: 700;
          color: var(--color-primary);
        }
      }

      > p {
        font-size: 16px;
        font-weight: 400;
        color: var(--color-gray-dark);
        line-height: 120%;
      }
    }
  }
`;

export function RangeQualitys() {
  const qualitys = [
    {
      id: 1,
      icon: UserCircleCheckIcon,
      title: '<strong>+1000</strong> Clientes atendidos',
      description: 'Mais de 1.000 clientes atendidos e roteiros pensados para quem busca o melhor do destino',
    },
    {
      id: 2,
      icon: CreditCardIcon,
      title: '<strong>Pagamento</strong> facilitado',
      description: 'Realize sua viagem com condições exclusivas e parcelamento que cabe no seu bolso.',
    },
    {
      id: 3,
      icon: AirplaneIcon,
      title: '<strong>Atendemos</strong> todos os destinos',
      description: 'Somos especialistas em Coreia, mas conectamos você a todos os destinos do mundo.',
    },
    {
      id: 4,
      icon: MapTrifoldIcon,
      title: '<strong>Fan meeting</strong> em São Paulo',
      description: 'Viva a experiência de estar perto do seu ídolo com suporte completo da nossa agência.',
    },
  ];

  return (
    <RangeQualitysContainer id="qualidades">
      {qualitys.map(({ id, icon: Icon, title, description }, index) => (
        <motion.div
          key={id}
          className="quality__item"
          variants={revealSoft}
          initial="hidden"
          whileInView="visible"
          viewport={viewportReveal}
          transition={{
            duration: 0.72,
            delay: index * 0.08,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <Icon size={32} weight="light" />
          <div className="quality__item-texts">
            <h3 dangerouslySetInnerHTML={{ __html: title }} />
            <p>{description}</p>
          </div>
        </motion.div>
      ))}
    </RangeQualitysContainer>
  );
}

export default RangeQualitys;
