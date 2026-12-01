<?php

namespace Tests\Feature;

use App\Actions\SyncUserRoles;
use App\Models\ContactMessage;
use App\Models\User;
use App\Settings\GoverneurSettings;
use Database\Seeders\GoverneurSettingsSeeder;
use Database\Seeders\RoleSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use OwenIt\Auditing\Models\Audit;
use Tests\TestCase;

/**
 * Journal d'audit (audit de sécurité #9) : comptes, rôles, messages de
 * contact et réglages du Gouverneur doivent être tracés.
 */
class AuditTrailTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        // Les tests tournent en console : on active l'audit comme en HTTP.
        config(['audit.console' => true]);

        $this->seed(RoleSeeder::class);
    }

    public function test_user_changes_are_audited_without_secrets(): void
    {
        $user = User::factory()->create();
        $user->update(['name' => 'Nouveau nom', 'password' => 'un-autre-mot-de-passe']);

        $created = Audit::where('auditable_type', User::class)->where('event', 'created')->sole();
        $updated = Audit::where('auditable_type', User::class)->where('event', 'updated')->sole();

        $this->assertArrayNotHasKey('password', $created->new_values);
        $this->assertArrayNotHasKey('remember_token', $created->new_values);
        $this->assertSame('Nouveau nom', $updated->new_values['name']);
        $this->assertArrayNotHasKey('password', $updated->new_values);
    }

    public function test_changes_to_excluded_fields_only_leave_no_empty_entry(): void
    {
        $user = User::factory()->create();
        $user->forceFill(['remember_token' => 'nouveau-jeton'])->save();
        $user->forceFill(['app_authentication_recovery_codes' => null])->save();

        $this->assertSame(0, Audit::where('auditable_type', User::class)->where('event', 'updated')->count());
    }

    public function test_role_changes_are_audited_with_before_and_after(): void
    {
        $admin = User::factory()->create();
        $admin->assignRole('super-administrateur');
        $target = User::factory()->create();
        $target->assignRole('editeur');

        $this->actingAs($admin);
        app(SyncUserRoles::class)->handle($target, ['administrateur', 'editeur']);

        $audit = Audit::where('event', 'roles_updated')->sole();

        $this->assertSame($target->id, (int) $audit->auditable_id);
        $this->assertSame($admin->id, (int) $audit->user_id);
        $this->assertSame(['editeur'], $audit->old_values['roles']);
        $this->assertSame(['administrateur', 'editeur'], $audit->new_values['roles']);
        $this->assertTrue($target->fresh()->hasRole('administrateur'));
    }

    public function test_unchanged_roles_do_not_create_an_audit(): void
    {
        $user = User::factory()->create();
        $user->assignRole('editeur');

        app(SyncUserRoles::class)->handle($user, ['editeur']);

        $this->assertSame(0, Audit::where('event', 'roles_updated')->count());
    }

    public function test_contact_message_audit_tracks_processing_only(): void
    {
        $message = ContactMessage::create([
            'nom' => 'Visiteur',
            'email' => 'visiteur@example.com',
            'objet' => 'Demande',
            'message' => 'Contenu personnel',
            'statut' => 'nouveau',
        ]);

        $this->assertSame(0, Audit::where('auditable_type', ContactMessage::class)->count());

        $message->update(['statut' => 'traite']);

        $audit = Audit::where('auditable_type', ContactMessage::class)->sole();
        $this->assertSame('updated', $audit->event);
        $this->assertSame(['statut' => 'traite'], $audit->new_values);
    }

    public function test_governor_settings_changes_are_audited(): void
    {
        $this->seed(GoverneurSettingsSeeder::class);
        $admin = User::factory()->create();
        $this->actingAs($admin);

        $settings = app(GoverneurSettings::class);
        $ancienne = $settings->citation;
        $settings->citation = 'Nouvelle citation';
        $settings->save();

        $audit = Audit::where('event', 'settings_updated')->sole();

        $this->assertSame(GoverneurSettings::class, $audit->auditable_type);
        $this->assertSame('gouverneur', $audit->tags);
        $this->assertSame($admin->id, (int) $audit->user_id);
        $this->assertSame(['citation' => $ancienne], $audit->old_values);
        $this->assertSame(['citation' => 'Nouvelle citation'], $audit->new_values);
    }
}
