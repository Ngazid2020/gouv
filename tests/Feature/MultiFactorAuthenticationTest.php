<?php

namespace Tests\Feature;

use App\Filament\Pages\Auth\Login;
use App\Filament\Resources\UserResource;
use App\Models\User;
use Database\Seeders\RoleSeeder;
use Filament\Auth\MultiFactor\App\AppAuthentication;
use Filament\Facades\Filament;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Livewire\Livewire;
use OwenIt\Auditing\Models\Audit;
use Tests\TestCase;

/**
 * Double authentification (TOTP) du back-office.
 */
class MultiFactorAuthenticationTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        // phpunit.xml désactive la 2FA pour les autres tests. L'exigence est lue
        // à l'enregistrement des routes Filament : il faut donc l'activer avant
        // le démarrage de l'application, pas via config() après coup.
        $this->setMfaRequiredEnv('true');

        parent::setUp();

        config(['audit.console' => true]);
        $this->seed(RoleSeeder::class);
        Filament::setCurrentPanel('admin');
    }

    protected function tearDown(): void
    {
        parent::tearDown();

        $this->setMfaRequiredEnv('false');
    }

    private function setMfaRequiredEnv(string $value): void
    {
        putenv("ADMIN_MFA_REQUIRED={$value}");
        $_ENV['ADMIN_MFA_REQUIRED'] = $_SERVER['ADMIN_MFA_REQUIRED'] = $value;
    }

    private function provider(): AppAuthentication
    {
        return AppAuthentication::make();
    }

    private function adminWithRole(string $role, bool $withTwoFactor = false): User
    {
        $user = User::factory()->create(['password' => 'Motdepasse-solide-1']);
        $user->assignRole($role);

        if ($withTwoFactor) {
            $user->saveAppAuthenticationSecret($this->provider()->generateSecret());
            $user->saveAppAuthenticationRecoveryCodes(['code-secours-1', 'code-secours-2']);
        }

        return $user->fresh();
    }

    public function test_account_without_2fa_is_forced_to_set_it_up(): void
    {
        $this->actingAs($this->adminWithRole('editeur'))
            ->get('/admin')
            ->assertRedirect('/admin/multi-factor-authentication/set-up');
    }

    public function test_account_with_2fa_can_access_the_back_office(): void
    {
        $this->actingAs($this->adminWithRole('editeur', withTwoFactor: true))
            ->get('/admin')
            ->assertOk();
    }

    public function test_login_requires_a_valid_code_when_2fa_is_enabled(): void
    {
        $user = $this->adminWithRole('editeur', withTwoFactor: true);

        $component = Livewire::test(Login::class)
            ->fillForm(['email' => $user->email, 'password' => 'Motdepasse-solide-1'])
            ->call('authenticate');

        // Mot de passe correct, mais pas encore de session : le code est exigé.
        $this->assertGuest();

        $component
            ->fillForm(['app' => ['code' => '000000']], 'multiFactorChallengeForm')
            ->call('authenticate')
            ->assertHasFormErrors(['app.code'], 'multiFactorChallengeForm');
        $this->assertGuest();

        $component
            ->fillForm(['app' => ['code' => $this->provider()->getCurrentCode($user)]], 'multiFactorChallengeForm')
            ->call('authenticate')
            ->assertHasNoFormErrors([], 'multiFactorChallengeForm');
        $this->assertAuthenticatedAs($user);
    }

    public function test_secrets_are_encrypted_hidden_and_never_audited(): void
    {
        $user = $this->adminWithRole('editeur');
        $secret = $this->provider()->generateSecret();
        $user->saveAppAuthenticationSecret($secret);

        $raw = DB::table('users')->where('id', $user->id)->value('app_authentication_secret');
        $this->assertNotSame($secret, $raw);
        $this->assertSame($secret, $user->fresh()->getAppAuthenticationSecret());
        $this->assertArrayNotHasKey('app_authentication_secret', $user->fresh()->toArray());

        $audit = Audit::where('auditable_type', User::class)->where('event', 'updated')->latest('id')->first();
        $this->assertSame('activée', $audit->new_values['double_authentification']);
        $this->assertStringNotContainsString($secret, json_encode([$audit->old_values, $audit->new_values]));
    }

    public function test_only_super_admin_can_reset_someone_elses_2fa(): void
    {
        $target = $this->adminWithRole('editeur', withTwoFactor: true);
        $superAdmin = $this->adminWithRole('super-administrateur', withTwoFactor: true);
        $admin = $this->adminWithRole('administrateur', withTwoFactor: true);

        $this->actingAs($admin);
        $this->assertFalse(UserResource::canResetMultiFactor($target));

        $this->actingAs($superAdmin);
        $this->assertFalse(UserResource::canResetMultiFactor($superAdmin));
        $this->assertTrue(UserResource::canResetMultiFactor($target));
    }
}
