<?php

namespace App\Support;

use Symfony\Component\HtmlSanitizer\HtmlSanitizer;
use Symfony\Component\HtmlSanitizer\HtmlSanitizerConfig;

/**
 * Assainit le HTML produit par les champs RichEditor du back-office avant
 * enregistrement. Le contenu est ensuite rendu tel quel côté public
 * (dangerouslySetInnerHTML) : la source doit donc être sûre.
 *
 * Liste blanche alignée sur la barre d'outils de l'éditeur. Tout le reste
 * (script, style, iframe, gestionnaires d'événements, schémas javascript:/data:)
 * est supprimé.
 */
class RichTextSanitizer
{
    public static function clean(?string $html): ?string
    {
        if ($html === null || trim($html) === '') {
            return $html;
        }

        return self::sanitizer()->sanitize($html);
    }

    private static function sanitizer(): HtmlSanitizer
    {
        $config = (new HtmlSanitizerConfig)
            ->allowElement('p')
            ->allowElement('br')
            ->allowElement('strong')
            ->allowElement('b')
            ->allowElement('em')
            ->allowElement('i')
            ->allowElement('u')
            ->allowElement('s')
            ->allowElement('ul')
            ->allowElement('ol')
            ->allowElement('li')
            ->allowElement('blockquote')
            ->allowElement('h2')
            ->allowElement('h3')
            ->allowElement('span')
            ->allowElement('a', ['href'])
            ->allowLinkSchemes(['https', 'http', 'mailto'])
            ->forceAttribute('a', 'rel', 'noopener noreferrer nofollow')
            // Supprime l'élément ET son contenu (pas seulement les balises).
            ->dropElement('script')
            ->dropElement('style')
            ->dropElement('iframe')
            ->withMaxInputLength(500_000);

        return new HtmlSanitizer($config);
    }
}
