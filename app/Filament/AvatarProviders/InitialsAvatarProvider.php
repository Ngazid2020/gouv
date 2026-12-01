<?php

declare(strict_types=1);

namespace App\Filament\AvatarProviders;

use Filament\AvatarProviders\Contracts\AvatarProvider;
use Filament\Facades\Filament;
use Illuminate\Database\Eloquent\Model;

/**
 * Avatar à initiales généré localement (SVG en data: URI).
 *
 * Remplace le fournisseur par défaut de Filament (ui-avatars.com), qui
 * envoyait une requête à un service tiers à chaque page du back-office.
 */
final class InitialsAvatarProvider implements AvatarProvider
{
    /** Bleu institutionnel de la charte (couleur primary du panneau). */
    private const BACKGROUND = '#08457E';

    private const FOREGROUND = '#FFFFFF';

    public function get(Model $record): string
    {
        $initials = str(Filament::getNameForDefaultAvatar($record))
            ->squish()
            ->explode(' ')
            ->filter()
            ->take(2)
            ->map(fn (string $part): string => mb_strtoupper(mb_substr($part, 0, 1)))
            ->join('');

        $text = htmlspecialchars($initials !== '' ? $initials : '?', ENT_QUOTES | ENT_XML1, 'UTF-8');

        $svg = '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">'
            .'<rect width="64" height="64" fill="'.self::BACKGROUND.'"/>'
            .'<text x="50%" y="50%" dy=".1em" fill="'.self::FOREGROUND.'" font-family="system-ui, sans-serif" '
            .'font-size="26" font-weight="600" text-anchor="middle" dominant-baseline="middle">'.$text.'</text>'
            .'</svg>';

        return 'data:image/svg+xml;base64,'.base64_encode($svg);
    }
}
