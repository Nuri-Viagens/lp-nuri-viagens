const WHATSAPP_PHONE = '5521998503052';

export const DEFAULT_WHATSAPP_MESSAGE =
    'Oi! Quero falar com a Nuri Viagens para planejar minha viagem.';

type PackageWhatsappMessageParams = {
    packageName: string;
    destinations?: string;
    duration?: string;
    installment?: string;
};

export const createWhatsAppUrl = (message: string = DEFAULT_WHATSAPP_MESSAGE) => {
    const normalizedMessage = message.trim();

    return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(normalizedMessage)}`;
};

export const openWhatsApp = (message: string = DEFAULT_WHATSAPP_MESSAGE) => {
    if (typeof window === 'undefined') {
        return;
    }

    window.open(createWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
};

export const buildPackageWhatsAppMessage = ({
    packageName,
    destinations,
    duration,
    installment,
}: PackageWhatsappMessageParams) => {
    const details = [
        destinations ? `Destino(s): ${destinations}` : null,
        duration ? `Duração: ${duration}` : null,
        installment ? `Condição: ${installment}` : null,
    ].filter(Boolean) as string[];

    const detailsBlock = details.length > 0 ? `\n${details.join('\n')}` : '';

    return `Olá! Quero fechar o ${packageName}.${detailsBlock}\n\nPode me passar os próximos passos?`;
};
