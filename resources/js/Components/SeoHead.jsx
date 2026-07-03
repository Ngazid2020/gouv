import { Head, usePage } from '@inertiajs/react';

const SITE_NAME = 'Gouvernorat de Ngazidja';
const BASE_URL  = 'https://gouvernorat-ngazidja.km';
const DEFAULT_OG_IMAGE = `${BASE_URL}/images/og-default.jpg`;

const ORG_SCHEMA = {
    '@context': 'https://schema.org',
    '@type': 'GovernmentOrganization',
    name: 'Gouvernorat de l\'Île Autonome de Ngazidja',
    url: BASE_URL,
    logo: `${BASE_URL}/images/logo.png`,
    address: {
        '@type': 'PostalAddress',
        streetAddress: 'Palais du Gouvernorat, Mrodjuu',
        addressLocality: 'Moroni',
        addressRegion: 'Ngazidja',
        addressCountry: 'KM',
    },
    sameAs: [],
};

export default function SeoHead({
    title,
    description,
    image,
    type    = 'website',
    noIndex = false,
}) {
    const { ziggy } = usePage().props;
    const url = ziggy?.location || BASE_URL;

    const fullTitle = title.includes('Ngazidja') || title.includes('Gouvernorat')
        ? title
        : `${title} — ${SITE_NAME}`;

    const ogImage = image
        ? (image.startsWith('http') ? image : `${BASE_URL}/storage/${image}`)
        : DEFAULT_OG_IMAGE;

    return (
        <Head>
            <title>{fullTitle}</title>
            {description && <meta head-key="description" name="description" content={description} />}
            <meta head-key="robots" name="robots" content={noIndex ? 'noindex,nofollow' : 'index,follow'} />
            <link head-key="canonical" rel="canonical" href={url} />

            {/* Open Graph */}
            <meta head-key="og:type"        property="og:type"        content={type} />
            <meta head-key="og:site_name"   property="og:site_name"   content={SITE_NAME} />
            <meta head-key="og:title"       property="og:title"       content={fullTitle} />
            <meta head-key="og:url"         property="og:url"         content={url} />
            <meta head-key="og:image"       property="og:image"       content={ogImage} />
            <meta head-key="og:image:width" property="og:image:width" content="1200" />
            <meta head-key="og:image:height"property="og:image:height"content="630" />
            {description && <meta head-key="og:description" property="og:description" content={description} />}

            {/* Twitter / X */}
            <meta head-key="twitter:card"        name="twitter:card"        content="summary_large_image" />
            <meta head-key="twitter:title"       name="twitter:title"       content={fullTitle} />
            <meta head-key="twitter:image"       name="twitter:image"       content={ogImage} />
            {description && <meta head-key="twitter:description" name="twitter:description" content={description} />}

            {/* JSON-LD Organisation */}
            <script
                head-key="jsonld-org"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_SCHEMA) }}
            />
        </Head>
    );
}
