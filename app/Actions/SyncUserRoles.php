<?php

declare(strict_types=1);

namespace App\Actions;

use App\Models\User;
use Illuminate\Support\Facades\Event;
use OwenIt\Auditing\Events\AuditCustom;

/**
 * Remplace les rôles d'un utilisateur et trace le changement dans le journal
 * d'audit (événement « roles_updated », avec les rôles avant/après).
 *
 * Les rôles spatie sont une relation pivot : leur modification ne déclenche
 * aucun événement Eloquent sur User, d'où cet enregistrement explicite.
 * Un seul audit est écrit, et seulement si l'ensemble des rôles a changé.
 */
final class SyncUserRoles
{
    /**
     * @param  array<int, string>  $roles  noms des rôles
     */
    public function handle(User $user, array $roles): void
    {
        $before = $this->roleNames($user);

        $user->syncRoles($roles);

        $after = $this->roleNames($user);

        if ($before === $after || ! User::isAuditingEnabled()) {
            return;
        }

        $user->auditEvent = 'roles_updated';
        $user->isCustomEvent = true;
        $user->auditCustomOld = ['roles' => $before];
        $user->auditCustomNew = ['roles' => $after];

        try {
            Event::dispatch(new AuditCustom($user));
        } finally {
            $user->auditCustomOld = $user->auditCustomNew = null;
            $user->isCustomEvent = false;
        }
    }

    /**
     * @return list<string>
     */
    private function roleNames(User $user): array
    {
        return $user->roles()->pluck('name')->sort()->values()->all();
    }
}
