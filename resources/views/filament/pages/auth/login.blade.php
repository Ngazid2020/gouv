<x-filament-panels::page.simple>
    {{-- Formulaire Filament (authentification Livewire) ───────────── --}}
    {{ $this->content }}

    {{-- Badge sécurité ─────────────────────────────────────────────── --}}
    <div class="gouv-sec-badge">
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
            <rect x="3" y="11" width="18" height="11" rx="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
        </svg>
        Connexion sécurisée · Accès réservé aux agents autorisés
    </div>

    {{-- Lien retour + état civil ────────────────────────────────────── --}}
    <div class="gouv-page-ft">
        <span class="gouv-state-label">Union des Comores · Île Autonome de Ngazidja</span>
        <a href="/" class="gouv-back-link">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" aria-hidden="true">
                <path d="M19 12H5M11 6l-6 6 6 6"/>
            </svg>
            Revenir au site public
        </a>
    </div>
</x-filament-panels::page.simple>
