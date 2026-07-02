<?php

namespace App\Providers\Filament;

use Filament\Http\Middleware\Authenticate;
use Filament\Http\Middleware\AuthenticateSession;
use Filament\Http\Middleware\DisableBladeIconComponents;
use Filament\Http\Middleware\DispatchServingFilamentEvent;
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
            ->login()

            /* ── Identité visuelle ─────────────────── */
            ->brandName('Gouvernorat de Ngazidja')
            ->brandLogo(fn () => view('filament.logo'))
            ->brandLogoHeight('2.8rem')

            /* ── Palette institutionnelle ──────────── */
            ->colors([
                'primary' => Color::hex('#08457E'),
                'gray'    => Color::Slate,
                'danger'  => Color::Red,
                'info'    => Color::Sky,
                'success' => Color::Emerald,
                'warning' => Color::Amber,
            ])

            /* ── CSS personnalisé (polices + surcharges) ── */
            ->renderHook('panels::head.end', fn () => new HtmlString($this->customStyles()))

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
</style>
HTML;
    }
}
