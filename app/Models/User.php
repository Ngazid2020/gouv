<?php

namespace App\Models;

use Database\Factories\UserFactory;
use Filament\Auth\MultiFactor\App\Concerns\InteractsWithAppAuthentication;
use Filament\Auth\MultiFactor\App\Concerns\InteractsWithAppAuthenticationRecovery;
use Filament\Auth\MultiFactor\App\Contracts\HasAppAuthentication;
use Filament\Auth\MultiFactor\App\Contracts\HasAppAuthenticationRecovery;
use Filament\Models\Contracts\FilamentUser;
use Filament\Panel;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use OwenIt\Auditing\Auditable;
use OwenIt\Auditing\Contracts\Auditable as AuditableContract;
use Spatie\Permission\Traits\HasRoles;

class User extends Authenticatable implements AuditableContract, FilamentUser, HasAppAuthentication, HasAppAuthenticationRecovery
{
    /** @use HasFactory<UserFactory> */
    use Auditable, HasFactory, HasRoles, InteractsWithAppAuthentication, InteractsWithAppAuthenticationRecovery, Notifiable;

    /**
     * Jamais de secret dans le journal d'audit (même haché ou chiffré).
     * Les changements de rôles sont tracés à part : cf. App\Actions\SyncUserRoles.
     * L'activation / désactivation de la 2FA est tracée sans le secret : cf. transformAudit().
     *
     * @var list<string>
     */
    protected $auditExclude = [
        'password',
        'remember_token',
        'app_authentication_secret',
        'app_authentication_recovery_codes',
    ];

    /**
     * Remplace les secrets 2FA exclus par un simple état lisible dans le journal.
     *
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    public function transformAudit(array $data): array
    {
        if (($data['event'] ?? null) !== 'updated') {
            return $data;
        }

        if ($this->wasChanged('app_authentication_secret')) {
            $active = filled($this->app_authentication_secret);
            $data['old_values']['double_authentification'] = $active ? 'désactivée' : 'activée';
            $data['new_values']['double_authentification'] = $active ? 'activée' : 'désactivée';
        }

        if ($this->wasChanged('app_authentication_recovery_codes') && filled($this->app_authentication_recovery_codes)) {
            $data['new_values']['codes_de_secours'] = 'régénérés';
        }

        if ($this->wasChanged('password')) {
            $data['new_values']['mot_de_passe'] = 'modifié';
        }

        return $data;
    }

    protected $fillable = [
        'name',
        'email',
        'password',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    public function canAccessPanel(Panel $panel): bool
    {
        return $this->hasAnyRole([
            'super-administrateur',
            'administrateur',
            'editeur',
            'gestionnaire-territorial',
            'referent-cabinet',
        ]);
    }
}
