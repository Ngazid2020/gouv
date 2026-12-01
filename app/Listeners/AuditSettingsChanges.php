<?php

declare(strict_types=1);

namespace App\Listeners;

use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Config;
use OwenIt\Auditing\Models\Audit;
use Spatie\LaravelSettings\Events\SavingSettings;

/**
 * Trace dans le journal d'audit les modifications des réglages
 * spatie/laravel-settings (contenus du Gouverneur, etc.).
 *
 * Les réglages ne sont pas des modèles Eloquent : le trait Auditable ne
 * s'applique pas. On écrit donc l'audit directement, avec seulement les
 * propriétés réellement modifiées.
 *
 * - auditable_type : classe de réglages (ex. App\Settings\GoverneurSettings)
 * - auditable_id   : 0 (un groupe de réglages n'a pas d'identifiant)
 * - tags           : nom du groupe de réglages
 */
final class AuditSettingsChanges
{
    public function handle(SavingSettings $event): void
    {
        if (! $this->auditingEnabled()) {
            return;
        }

        $original = $event->originalValues?->all() ?? [];
        $old = [];
        $new = [];

        foreach ($event->properties->all() as $name => $value) {
            $previous = $original[$name] ?? null;

            if ($previous !== $value) {
                $old[$name] = $previous;
                $new[$name] = $value;
            }
        }

        if ($new === []) {
            return;
        }

        $user = Auth::user();
        $request = request();

        Audit::create([
            'user_type' => $user ? $user->getMorphClass() : null,
            'user_id' => $user?->getAuthIdentifier(),
            'event' => 'settings_updated',
            'auditable_type' => $event->settings::class,
            'auditable_id' => 0,
            'old_values' => $old,
            'new_values' => $new,
            'url' => App::runningInConsole() ? 'console' : $request->fullUrl(),
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
            'tags' => $event->settings::group(),
        ]);
    }

    private function auditingEnabled(): bool
    {
        if (! Config::get('audit.enabled', true)) {
            return false;
        }

        return ! App::runningInConsole() || Config::get('audit.console', false);
    }
}
