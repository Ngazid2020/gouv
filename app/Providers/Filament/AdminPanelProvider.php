<?php

namespace App\Providers\Filament;

use App\Filament\AvatarProviders\InitialsAvatarProvider;
use App\Filament\Pages\Auth\Login;
use Filament\Auth\MultiFactor\App\AppAuthentication;
use Filament\Http\Middleware\Authenticate;
use Filament\Http\Middleware\AuthenticateSession;
use Filament\Http\Middleware\DisableBladeIconComponents;
use Filament\Http\Middleware\DispatchServingFilamentEvent;
use Filament\Navigation\NavigationItem;
use Filament\Pages\Dashboard;
use Filament\Panel;
use Filament\PanelProvider;
use Filament\Support\Colors\Color;
use Filament\Widgets\AccountWidget;
use Filament\Widgets\FilamentInfoWidget;
use Illuminate\Cookie\Middleware\AddQueuedCookiesToResponse;
use Illuminate\Cookie\Middleware\EncryptCookies;
use Illuminate\Foundation\Http\Middleware\VerifyCsrfToken;
use Illuminate\Routing\Middleware\SubstituteBindings;
use Illuminate\Session\Middleware\StartSession;
use Illuminate\Support\HtmlString;
use Illuminate\View\Middleware\ShareErrorsFromSession;

class AdminPanelProvider extends PanelProvider
{
    public function panel(Panel $panel): Panel
    {
        return $panel
            ->default()
            ->id('admin')
            ->path('admin')
            ->login(Login::class)

            /* ── Double authentification (TOTP) ─────── */
            // Page profil : activation de la 2FA, codes de secours, mot de passe.
            ->profile(isSimple: false)
            ->multiFactorAuthentication(
                [
                    AppAuthentication::make()
                        ->brandName('Gouvernorat de Ngazidja')
                        ->recoverable()
                        ->regenerableRecoveryCodes(),
                ],
                // Obligatoire pour tout accès au back-office (désactivable via ADMIN_MFA_REQUIRED).
                // Lu à l'enregistrement des routes : relancer `php artisan route:cache` /
                // `optimize` après changement de la variable.
                isRequired: (bool) config('auth.admin_mfa_required', true),
            )

            /* ── Identité visuelle ─────────────────── */
            ->brandName('Gouvernorat de Ngazidja')
            ->brandLogo(fn () => view('filament.logo'))
            ->brandLogoHeight('4.5rem')
            ->defaultAvatarProvider(InitialsAvatarProvider::class)

            /* ── Palette institutionnelle ──────────── */
            ->colors([
                'primary' => Color::hex('#08457E'),
                'gray' => Color::Slate,
                'danger' => Color::Red,
                'info' => Color::Sky,
                'success' => Color::Emerald,
                'warning' => Color::Amber,
            ])

            /* ── CSS + décors login ────────────────────── */
            ->renderHook('panels::head.end', fn () => new HtmlString($this->customStyles()))
            ->renderHook(
                'panels::body.end',
                fn () => request()->routeIs('filament.admin.auth.login')
                    ? new HtmlString($this->authDecorations())
                    : '',
            )

            /* ── Lien retour site public ───────────── */
            ->navigationItems([
                NavigationItem::make('← Site public')
                    ->url('/')
                    ->icon('heroicon-o-arrow-left-circle')
                    ->openUrlInNewTab(false)
                    ->sort(99),
            ])

            /* ── Comportement de la navigation ─────── */
            ->sidebarCollapsibleOnDesktop()

            /* ── Ressources & pages ───────────────── */
            ->discoverResources(in: app_path('Filament/Resources'), for: 'App\Filament\Resources')
            ->discoverPages(in: app_path('Filament/Pages'), for: 'App\Filament\Pages')
            ->pages([
                Dashboard::class,
            ])
            ->discoverWidgets(in: app_path('Filament/Widgets'), for: 'App\Filament\Widgets')
            ->widgets([
                AccountWidget::class,
                FilamentInfoWidget::class,
            ])

            /* ── Middleware ───────────────────────── */
            ->middleware([
                EncryptCookies::class,
                AddQueuedCookiesToResponse::class,
                StartSession::class,
                AuthenticateSession::class,
                ShareErrorsFromSession::class,
                VerifyCsrfToken::class,
                SubstituteBindings::class,
                DisableBladeIconComponents::class,
                DispatchServingFilamentEvent::class,
            ])
            ->authMiddleware([
                Authenticate::class,
            ]);
    }

    private function customStyles(): string
    {
        return <<<'HTML'
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400&family=Instrument+Sans:wght@400;500;600&family=Archivo:wght@400;500;600&display=swap" rel="stylesheet">
<style>
/* ── Corps : Instrument Sans ───────────────────────────────── */
body, .fi-body, input, select, textarea, button {
    font-family: 'Instrument Sans', system-ui, sans-serif;
}

/* ── Titres de page ────────────────────────────────────────── */
[class*="fi-header-heading"],
[class*="fi-section-header-heading"],
[class*="fi-simple-page-header-heading"],
.fi-dashboard-widget h2 {
    font-family: 'Fraunces', Georgia, serif !important;
    letter-spacing: -0.02em;
}

/* ── Sidebar header : dégradé institutionnel ───────────────── */
.fi-sidebar-header {
    background: linear-gradient(160deg, #0d4a86 0%, #071A33 100%) !important;
    border-bottom: 1px solid rgba(255,255,255,0.08) !important;
}
.fi-sidebar-header .fi-logo {
    filter: brightness(0) invert(1);
}

/* ── Sidebar : fond légèrement teinté ──────────────────────── */
.fi-sidebar {
    background-color: #f8fafd !important;
    border-right: 1px solid #e2e9f1 !important;
}

/* ── Groupes de navigation : étiquettes en or ──────────────── */
.fi-sidebar-group > button > span,
.fi-sidebar-group-label,
[class*="fi-sidebar-group"] > [role="button"] span {
    color: #C8A24A !important;
    font-family: 'Archivo', system-ui, sans-serif !important;
    font-size: 0.68rem !important;
    letter-spacing: 0.1em !important;
    text-transform: uppercase !important;
}

/* ── Topbar : cohérence avec l'en-tête du site ─────────────── */
.fi-topbar {
    background: #fff !important;
    border-bottom: 1px solid #e2e9f1 !important;
}

/* ── Stat widgets : accentuation en or ─────────────────────── */
.fi-wi-stats-overview-stat {
    border-top: 3px solid #C8A24A !important;
}

/* ── Badges de rôles ────────────────────────────────────────── */
.fi-badge {
    font-family: 'Archivo', system-ui, sans-serif;
    letter-spacing: 0.04em;
}

/* ═══════════════════════════════════════════════════════════════
   PAGE DE CONNEXION — design immersif marine/or
   Scope : body.fi-panel-admin:has(.fi-simple-layout)
   ═══════════════════════════════════════════════════════════════ */

/* 1. Fond dégradé sur le body admin + login */
body.fi-panel-admin:has(.fi-simple-layout) {
    background: radial-gradient(120% 90% at 75% -10%, #16518f 0%, #08457E 45%, #072647 100%) fixed !important;
    min-height: 100dvh;
}

/* 2. Container layout : transparent (le fond vient du body) */
body.fi-panel-admin:has(.fi-simple-layout) .fi-simple-layout {
    background: transparent !important;
}

/* 3. LE VRAI CARD (fi-simple-main) → verre givré
      Remplace : bg-white + shadow-xs + ring-1 de Filament */
body.fi-panel-admin:has(.fi-simple-layout) .fi-simple-main {
    background: rgba(255,255,255,.065) !important;
    box-shadow:
        0 48px 90px -28px rgba(0,0,0,.7),
        0 0 0 1px rgba(255,255,255,.13),
        inset 0 1px 0 rgba(255,255,255,.09) !important;
    backdrop-filter: blur(18px) !important;
    -webkit-backdrop-filter: blur(18px) !important;
    border-radius: 24px !important;
    max-width: 440px !important;
    position: relative !important;
}

/* 4. Header centré */
body.fi-panel-admin:has(.fi-simple-layout) .fi-simple-header {
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    text-align: center !important;
    gap: 0 !important;
}

/* 5. Logo (emblème SVG) — pas d'inversion, fond sombre déjà adapté */
body.fi-panel-admin:has(.fi-simple-layout) .fi-logo {
    filter: none !important;
    display: block !important;
    margin-bottom: .6rem !important;
    line-height: 0 !important;
}

/* 6. Eyebrow "ESPACE ADMINISTRATION" — ::before sur le h1
      S'affiche ENTRE le logo et le texte du heading (correct) */
body.fi-panel-admin:has(.fi-simple-layout) .fi-simple-header-heading::before {
    content: 'Espace Administration';
    display: block !important;
    font-family: 'Archivo', system-ui, sans-serif !important;
    font-size: .67rem !important;
    font-weight: 600 !important;
    letter-spacing: .18em !important;
    text-transform: uppercase !important;
    color: #C8A24A !important;
    margin-bottom: .6rem;
}

/* 7. Titre h1 */
body.fi-panel-admin:has(.fi-simple-layout) .fi-simple-header-heading {
    color: #fff !important;
    font-family: 'Fraunces', Georgia, serif !important;
    font-size: 1.55rem !important;
    font-weight: 600 !important;
    letter-spacing: -.025em !important;
    line-height: 1.2 !important;
    text-align: center !important;
    margin-bottom: .4rem !important;
}

/* 8. Sous-titre */
body.fi-panel-admin:has(.fi-simple-layout) .fi-simple-header-subheading {
    color: #9fc0e0 !important;
    font-size: .84rem !important;
    text-align: center !important;
    margin-bottom: 0 !important;
}

/* 8. Labels des champs
      En Filament v4 la couleur est sur le <span> enfant (text-gray-950),
      pas sur l'élément <label> lui-même. */
body.fi-panel-admin:has(.fi-simple-layout) .fi-fo-field-wrp-label span,
body.fi-panel-admin:has(.fi-simple-layout) label span {
    color: #9fc0e0 !important;
    font-family: 'Archivo', system-ui, sans-serif !important;
    font-size: .68rem !important;
    font-weight: 600 !important;
    letter-spacing: .09em !important;
    text-transform: uppercase !important;
}

/* 9. Wrapper de champ (.fi-input-wrp)
      Remplace : bg-white + ring-1 ring-gray-950/10 de Filament */
body.fi-panel-admin:has(.fi-simple-layout) .fi-input-wrp {
    background: rgba(255,255,255,.075) !important;
    box-shadow: 0 0 0 1px rgba(255,255,255,.16) !important;
    border-radius: 12px !important;
}
body.fi-panel-admin:has(.fi-simple-layout) .fi-input-wrp:focus-within {
    background: rgba(255,255,255,.1) !important;
    box-shadow: 0 0 0 2px #C8A24A !important;
}

/* 10. Input natif (.fi-input) */
body.fi-panel-admin:has(.fi-simple-layout) .fi-input {
    background: transparent !important;
    color: #EBF4FD !important;
    caret-color: #C8A24A !important;
}
body.fi-panel-admin:has(.fi-simple-layout) .fi-input::placeholder {
    color: rgba(159,192,224,.42) !important;
}

/* 11. Bouton "Se connecter" (.fi-btn dans le contenu du simple-page)
       Remplace le bg CSS-variable de Filament par le dégradé or */
body.fi-panel-admin:has(.fi-simple-layout) .fi-simple-page-content .fi-btn {
    background: linear-gradient(135deg, #C8A24A, #E3C878) !important;
    color: #3a2c06 !important;
    border-radius: 999px !important;
    font-family: 'Archivo', system-ui, sans-serif !important;
    font-size: .85rem !important;
    font-weight: 700 !important;
    letter-spacing: .08em !important;
    text-transform: uppercase !important;
    box-shadow: 0 10px 32px -12px rgba(200,162,74,.8) !important;
    border: none !important;
    width: 100% !important;
    justify-content: center !important;
}
body.fi-panel-admin:has(.fi-simple-layout) .fi-simple-page-content .fi-btn:hover {
    background: linear-gradient(135deg, #d4ae58, #e8d48a) !important;
    box-shadow: 0 14px 38px -12px rgba(200,162,74,.95) !important;
    transform: translateY(-1px);
}

/* 12. Liens (mot de passe oublié, etc.) */
body.fi-panel-admin:has(.fi-simple-layout) .fi-simple-page a {
    color: #9fc0e0 !important;
}
body.fi-panel-admin:has(.fi-simple-layout) .fi-simple-page a:hover {
    color: #C8A24A !important;
}

/* 13. Textes secondaires */
body.fi-panel-admin:has(.fi-simple-layout) .fi-simple-page p,
body.fi-panel-admin:has(.fi-simple-layout) .fi-simple-page small {
    color: #9fc0e0;
}

/* 14. Icône préfixe dans les inputs */
body.fi-panel-admin:has(.fi-simple-layout) .fi-input-wrp-prefix .fi-icon {
    color: rgba(159,192,224,.5) !important;
    width: 1.1rem !important;
    height: 1.1rem !important;
}
body.fi-panel-admin:has(.fi-simple-layout) .fi-input-wrp:focus-within .fi-input-wrp-prefix .fi-icon {
    color: #C8A24A !important;
}

/* 15. Badge sécurité + footer */
.gouv-sec-badge {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    margin-top: 1.5rem;
    padding-top: 1.25rem;
    border-top: 1px solid rgba(255,255,255,.07);
    font-family: 'Archivo', system-ui, sans-serif;
    font-size: .62rem;
    letter-spacing: .07em;
    text-transform: uppercase;
    color: rgba(159,192,224,.32);
}
.gouv-page-ft {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    margin-top: 1.25rem;
}
.gouv-state-label {
    font-family: 'Archivo', system-ui, sans-serif;
    font-size: .6rem;
    letter-spacing: .17em;
    text-transform: uppercase;
    color: rgba(159,192,224,.28) !important;
}
.gouv-back-link {
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    font-size: .8rem !important;
    color: rgba(159,192,224,.42) !important;
    text-decoration: none !important;
}
.gouv-back-link:hover { color: #C8A24A !important; }

.gouv-auth-arc {
    position: fixed; top: -200px; left: -140px;
    width: 500px; height: 500px;
    border: 1.5px solid rgba(200,162,74,.09);
    border-radius: 50%;
    pointer-events: none; z-index: 0;
}
.gouv-auth-arc::after {
    content: ''; position: absolute; inset: 32px;
    border: 1px solid rgba(200,162,74,.05);
    border-radius: 50%;
}
#gouv-stars {
    position: fixed; inset: 0;
    pointer-events: none; z-index: 0; opacity: .5;
}
.gouv-island-mark {
    position: fixed; right: -40px; bottom: -20px;
    width: 500px; height: 500px;
    opacity: .035; pointer-events: none; z-index: 0;
}

@media (max-width: 640px) {
    .gouv-island-mark, .gouv-auth-arc { display: none; }
    body.fi-panel-admin:has(.fi-simple-layout) .fi-simple-main { padding-left: 1.5rem !important; padding-right: 1.5rem !important; }
}

/* ── 16. Transitions (actives même avec prefers-reduced-motion) ─ */
body.fi-panel-admin:has(.fi-simple-layout) .fi-input-wrp {
    transition: background .2s ease, box-shadow .2s ease;
}
body.fi-panel-admin:has(.fi-simple-layout) .fi-input-wrp-prefix .fi-icon {
    transition: color .25s ease;
}
body.fi-panel-admin:has(.fi-simple-layout) .fi-simple-page-content .fi-btn {
    transition: transform .2s ease, box-shadow .25s ease, background .2s ease !important;
}
.gouv-back-link { transition: color .2s ease !important; }

/* ── 17. Animations d'entrée & ambiantes ───────────────────────── */
@media (prefers-reduced-motion: no-preference) {
    @keyframes gouvFadeUp {
        from { opacity: 0; transform: translateY(22px); }
        to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes gouvFadeIn {
        from { opacity: 0; }
        to   { opacity: 1; }
    }
    @keyframes gouvBtnGlow {
        0%, 100% { box-shadow: 0 10px 32px -12px rgba(200,162,74,.8) !important; }
        50%       { box-shadow: 0 16px 52px -8px  rgba(200,162,74,.42) !important; }
    }
    @keyframes gouvArcFloat {
        0%, 100% { transform: translateY(0) rotate(0deg); }
        50%       { transform: translateY(14px) rotate(1.5deg); }
    }
    @keyframes gouvIslandDrift {
        0%, 100% { transform: translate(0, 0); }
        50%       { transform: translate(-9px, -11px); }
    }

    /* Entrée de la carte */
    body.fi-panel-admin:has(.fi-simple-layout) .fi-simple-main {
        animation: gouvFadeUp .75s cubic-bezier(.22,1,.36,1) both;
    }
    /* Stagger des éléments de l'en-tête */
    body.fi-panel-admin:has(.fi-simple-layout) .fi-logo {
        animation: gouvFadeUp .6s .08s cubic-bezier(.22,1,.36,1) both;
    }
    body.fi-panel-admin:has(.fi-simple-layout) .fi-simple-header-heading {
        animation: gouvFadeUp .6s .18s cubic-bezier(.22,1,.36,1) both;
    }
    body.fi-panel-admin:has(.fi-simple-layout) .fi-simple-header-subheading {
        animation: gouvFadeUp .6s .26s cubic-bezier(.22,1,.36,1) both;
    }
    /* Formulaire */
    body.fi-panel-admin:has(.fi-simple-layout) .fi-simple-page-content {
        animation: gouvFadeUp .6s .34s cubic-bezier(.22,1,.36,1) both;
    }
    /* Badge + footer */
    .gouv-sec-badge { animation: gouvFadeIn .5s .56s both; }
    .gouv-page-ft   { animation: gouvFadeIn .5s .66s both; }
    /* Bouton : pulsation or douce en boucle */
    body.fi-panel-admin:has(.fi-simple-layout) .fi-simple-page-content .fi-btn {
        animation: gouvBtnGlow 3.5s 1.4s ease-in-out infinite;
    }
    /* Éléments décoratifs */
    .gouv-auth-arc    { animation: gouvArcFloat 9s ease-in-out infinite; }
    .gouv-island-mark { animation: gouvIslandDrift 13s ease-in-out infinite; }
}
</style>
HTML;
    }

    private function authDecorations(): string
    {
        $islandPath = 'M47.8,80.4 L44.7,81.0 L44.6,80.9 L42.9,81.1 L41.7,80.6 L40.9,80.8 L37.5,79.1 L37.3,78.5 L36.6,78.2 L35.9,77.4 L35.7,76.9 L35.3,76.6 L35.2,75.9 L34.9,75.7 L34.3,74.0 L34.4,73.3 L34.1,73.0 L34.0,72.2 L33.6,71.6 L32.7,70.9 L32.3,70.2 L32.1,70.3 L31.9,70.0 L31.0,69.7 L30.3,69.1 L30.7,68.1 L30.1,67.0 L30.6,66.1 L30.0,66.1 L29.5,65.5 L29.4,65.5 L29.3,65.8 L29.4,65.0 L29.1,63.9 L29.4,63.4 L28.8,62.6 L29.0,61.6 L30.4,59.8 L30.7,58.7 L31.3,57.8 L31.8,57.9 L32.3,57.6 L32.2,56.9 L31.9,56.7 L32.4,54.9 L33.6,53.7 L33.6,53.4 L34.2,53.3 L34.3,53.0 L34.2,52.0 L34.0,51.9 L34.2,51.5 L34.1,50.6 L33.6,50.3 L33.8,49.9 L33.4,48.7 L33.7,48.5 L33.8,47.9 L33.7,47.3 L33.9,46.6 L33.5,46.4 L33.3,45.7 L33.7,44.9 L33.5,44.4 L33.7,44.2 L33.4,43.8 L33.5,42.7 L33.4,42.4 L33.9,41.3 L33.9,41.0 L34.1,40.8 L34.1,40.2 L34.6,39.0 L34.6,38.2 L35.0,37.2 L34.9,36.7 L34.5,36.5 L34.3,36.0 L34.1,34.5 L34.4,33.3 L34.2,32.7 L35.8,29.0 L36.1,27.6 L35.7,26.7 L35.9,26.1 L35.8,25.7 L35.0,24.1 L35.2,23.6 L35.0,22.9 L35.1,22.3 L34.6,21.6 L34.6,20.8 L33.8,19.6 L34.0,19.2 L34.4,19.0 L34.5,17.5 L34.9,16.8 L34.8,15.8 L35.0,14.3 L35.6,13.8 L36.3,11.6 L38.7,10.1 L39.6,9.0 L40.2,8.8 L41.4,9.3 L41.5,9.1 L41.4,8.7 L41.7,8.4 L42.7,8.1 L43.2,8.2 L43.7,7.9 L44.7,7.9 L45.5,7.0 L46.3,7.2 L47.5,7.1 L48.3,7.7 L49.6,8.0 L50.2,8.0 L50.4,8.2 L51.2,8.2 L51.3,7.9 L52.4,8.3 L53.0,8.3 L53.4,8.9 L53.5,10.3 L53.7,10.3 L53.6,10.6 L53.8,10.7 L53.6,10.9 L53.8,11.1 L54.3,10.7 L54.4,11.0 L54.0,11.1 L53.9,11.9 L54.2,12.1 L54.2,12.4 L54.5,12.5 L55.6,13.7 L55.4,14.0 L55.8,14.9 L56.1,16.0 L55.9,17.3 L56.5,17.6 L56.0,18.8 L56.3,19.1 L56.0,19.1 L56.1,19.6 L55.5,20.0 L55.6,20.6 L55.3,21.0 L55.1,22.4 L55.3,22.5 L54.9,23.1 L55.1,23.4 L54.3,24.2 L53.8,25.5 L54.1,25.8 L54.1,26.1 L53.8,26.4 L53.8,27.0 L54.2,27.6 L54.0,28.0 L54.6,28.4 L55.1,29.4 L55.1,29.8 L54.8,30.0 L54.8,30.5 L55.0,30.7 L54.7,30.8 L54.8,31.4 L54.4,31.7 L54.7,31.7 L54.7,32.5 L54.4,32.7 L54.5,33.3 L54.3,33.5 L54.7,33.7 L54.8,34.2 L54.6,34.6 L54.9,35.0 L54.6,36.1 L54.8,36.4 L54.4,36.8 L54.5,37.6 L54.3,37.9 L53.8,37.9 L53.6,38.2 L53.7,39.3 L53.1,41.8 L53.4,42.3 L53.3,42.6 L53.6,42.7 L53.6,43.0 L52.8,43.5 L52.6,43.9 L53.4,46.0 L53.3,46.4 L54.0,47.6 L53.5,48.1 L53.6,48.3 L53.4,48.5 L53.4,49.5 L53.9,49.8 L53.9,50.3 L54.4,50.6 L54.4,51.1 L54.9,51.1 L55.2,51.3 L55.2,51.7 L55.7,51.8 L56.1,52.6 L56.7,52.8 L56.8,53.2 L57.1,53.3 L57.0,54.3 L57.3,54.7 L58.0,55.2 L58.3,55.7 L58.2,56.3 L58.7,57.4 L58.8,58.2 L59.6,58.6 L59.8,59.4 L59.6,59.9 L60.3,60.5 L60.4,60.9 L61.0,61.4 L61.6,63.0 L61.7,64.1 L62.1,64.4 L61.8,65.7 L62.2,66.3 L62.1,67.3 L62.4,68.3 L62.1,69.2 L61.6,70.0 L62.1,70.2 L62.1,70.7 L62.9,71.8 L63.2,73.1 L63.1,73.4 L63.8,74.6 L63.9,75.4 L63.8,75.6 L64.0,75.8 L64.5,75.8 L65.1,76.5 L65.2,77.0 L65.4,77.2 L65.4,77.7 L66.3,78.8 L66.3,79.8 L66.7,80.4 L67.3,80.5 L67.5,81.0 L67.8,81.0 L67.7,81.4 L68.1,81.7 L68.3,82.8 L68.8,82.8 L69.8,83.3 L69.8,83.6 L70.2,83.8 L70.2,84.8 L70.0,84.9 L70.2,85.4 L71.1,85.7 L71.2,86.2 L70.7,86.6 L70.7,87.0 L70.1,87.0 L69.3,87.6 L69.4,87.8 L69.0,88.2 L68.4,88.4 L68.3,88.8 L68.6,88.8 L68.9,89.1 L68.7,89.9 L68.1,90.9 L67.5,90.8 L67.3,91.0 L66.8,90.8 L66.6,91.2 L67.1,91.5 L66.8,91.9 L66.0,91.8 L65.5,92.5 L64.6,92.9 L64.7,92.6 L64.4,93.0 L64.0,92.9 L64.0,92.8 L63.5,93.0 L62.9,92.7 L62.3,92.8 L58.8,90.4 L58.0,89.3 L57.8,88.4 L57.5,88.1 L57.0,88.3 L56.6,88.1 L55.3,87.0 L55.0,86.5 L53.5,85.3 L52.0,83.3 L52.0,82.7 L51.6,81.6 L51.3,81.4 L50.9,81.5 L49.9,80.9 L47.8,80.4Z';

        return <<<HTML
<canvas id="gouv-stars"></canvas>
<div class="gouv-auth-arc" aria-hidden="true"></div>
<svg class="gouv-island-mark" viewBox="28 7 44 88" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="{$islandPath}" fill="#cfe0f2"/>
</svg>
<script>
(function () {
    var canvas = document.getElementById('gouv-stars');
    if (!canvas) return;
    var ctx    = canvas.getContext('2d');
    var dots   = [];
    var raf    = null;
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function buildDots() {
        dots = Array.from({ length: 60 }, function (_, i) {
            return {
                x:     (i * 137.508 + 40) % canvas.width,
                y:     (i *  97.314 + 30) % canvas.height,
                r:     i % 4 === 0 ? 1.5 : i % 3 === 0 ? 1.1 : 0.75,
                base:  0.12 + (i % 6) * 0.07,
                amp:   0.08 + (i % 5) * 0.04,
                spd:   0.30 + (i % 7) * 0.14,
                phase: i * 0.693,
            };
        });
    }

    function resize() {
        canvas.width  = window.innerWidth;
        canvas.height = window.innerHeight;
        buildDots();
    }

    function drawFrame(t) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        var ts = (t || 0) * 0.001;
        dots.forEach(function (d) {
            var o = reduced
                ? d.base
                : d.base + Math.sin(ts * d.spd + d.phase) * d.amp;
            ctx.beginPath();
            ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255,255,255,' + Math.max(0.04, Math.min(0.9, o)) + ')';
            ctx.fill();
        });
    }

    function loop(t) {
        drawFrame(t);
        raf = requestAnimationFrame(loop);
    }

    resize();
    if (reduced) {
        drawFrame(0);
    } else {
        raf = requestAnimationFrame(loop);
    }

    window.addEventListener('resize', function () {
        resize();
        if (reduced) drawFrame(0);
    });
}());
</script>
HTML;
    }
}
