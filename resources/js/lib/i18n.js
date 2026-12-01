import { usePage } from '@inertiajs/react';
import fr from '../../../lang/fr.json';

/**
 * Traductions côté React, alignées sur Laravel : mêmes fichiers lang/{locale}.json,
 * même convention (la phrase anglaise sert de clé), mêmes remplacements « :nom ».
 * Pour ajouter une langue : importer lang/{locale}.json et l'ajouter à CATALOGUES.
 */
const CATALOGUES = { fr };

export function translate(locale, key, replacements = {}) {
    let line = CATALOGUES[locale]?.[key] ?? key;

    for (const [name, value] of Object.entries(replacements)) {
        line = line.replaceAll(`:${name}`, String(value));
    }

    return line;
}

/** Retourne la fonction __(clé, remplacements) pour la langue partagée par Inertia. */
export function useTranslation() {
    const { locale } = usePage().props;

    return (key, replacements) => translate(locale, key, replacements);
}
