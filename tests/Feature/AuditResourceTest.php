<?php

namespace Tests\Feature;

use App\Filament\Resources\AuditResource;
use App\Filament\Resources\AuditResource\Pages\ListAudits;
use App\Models\User;
use Database\Seeders\RoleSeeder;
use Filament\Actions\Testing\TestAction;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Livewire\Livewire;
use OwenIt\Auditing\Models\Audit;
use Tests\TestCase;

class AuditResourceTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        config(['audit.console' => true]);
        $this->seed(RoleSeeder::class);
    }

    private function userWithRole(string $role): User
    {
        $user = User::factory()->create();
        $user->assignRole($role);

        return $user;
    }

    public function test_super_admin_can_browse_the_audit_log(): void
    {
        $admin = $this->userWithRole('super-administrateur');
        User::factory()->create(['name' => 'Compte audité']);

        $this->actingAs($admin)
            ->get('/admin/journal-audit')
            ->assertOk()
            ->assertSee('Création')
            ->assertSee('Utilisateur #');
    }

    public function test_other_roles_cannot_access_the_audit_log(): void
    {
        foreach (['administrateur', 'editeur', 'gestionnaire-territorial', 'referent-cabinet'] as $role) {
            $this->actingAs($this->userWithRole($role))
                ->get('/admin/journal-audit')
                ->assertForbidden();
        }
    }

    public function test_audit_log_is_read_only(): void
    {
        $audit = new Audit;

        $this->actingAs($this->userWithRole('super-administrateur'));

        $this->assertFalse(AuditResource::canCreate());
        $this->assertFalse(AuditResource::canEdit($audit));
        $this->assertFalse(AuditResource::canDelete($audit));
        $this->assertFalse(AuditResource::canDeleteAny());
    }

    public function test_super_admin_can_open_an_audit_entry(): void
    {
        $admin = $this->userWithRole('super-administrateur');
        $this->actingAs($admin);

        $target = User::factory()->create(['name' => 'Avant']);
        $target->update(['name' => 'Après']);
        $audit = Audit::where('event', 'updated')->where('auditable_id', $target->id)->sole();

        Livewire::test(ListAudits::class)
            ->mountAction(TestAction::make('view')->table($audit))
            ->assertSuccessful()
            ->assertMountedActionModalSee(['Modification', 'Changements', 'Avant', 'Après']);
    }

    public function test_changes_are_escaped(): void
    {
        $audit = new Audit([
            'old_values' => ['titre' => 'Avant'],
            'new_values' => ['titre' => '<img src=x onerror=alert(1)>', 'roles' => ['editeur', 'administrateur']],
        ]);

        $html = AuditResource::changesTable($audit)->toHtml();

        $this->assertStringNotContainsString('<img', $html);
        $this->assertStringContainsString('&lt;img src=x onerror=alert(1)&gt;', $html);
        $this->assertStringContainsString('editeur, administrateur', $html);
    }
}
