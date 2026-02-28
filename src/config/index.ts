import { Metadata } from "next";

export const SITE_CONFIG: Metadata = {
    title: {
        default: "Yami - Transformando Ideias em experiências  Digitais",
        template: `%s | Yami`
    },
    description: "Yami é uma plataforma de desenvolvimento de sites que utiliza inteligência artificial para criar experiências digitais personalizadas e eficientes.",
    icons: {
        icon: [
            {
                url: "/icons/sem-background.png",
                href: "/icons/sem-background.png",
                // provide a larger resolution so browsers can use a bigger favicon when available
                sizes: "192x192",
                type: "image/png",
            }
        ]
    },
    openGraph: {
        title: "Yami - Transformando Ideias em experiências Digitais",
        description: "Yami é uma plataforma de desenvolvimento de sites que utiliza inteligência artificial para criar experiências digitais personalizadas e eficientes.",
        images: [
            {
                url: "/assets/og-image.png",
            }
        ]
    },
    twitter: {
        card: "summary_large_image",
        creator: "@shreyassihasane",
        title: "Yami - Transformando Ideias em experiências Digitais",
        description: "Yami é uma plataforma de desenvolvimento de sites que utiliza inteligência artificial para criar experiências digitais personalizadas e eficientes.",
        images: [
            {
                url: "/assets/og-image.png",
            }
        ]
    },
    metadataBase: new URL("https://yamidev.com.br"),
};
