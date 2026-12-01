<?php

namespace Tests\Unit;

use App\Filament\AvatarProviders\InitialsAvatarProvider;
use App\Models\User;
use Tests\TestCase;

class InitialsAvatarProviderTest extends TestCase
{
    private function svgFor(string $name): string
    {
        $url = (new InitialsAvatarProvider)->get(new User(['name' => $name]));

        $this->assertStringStartsWith('data:image/svg+xml;base64,', $url);

        return base64_decode(substr($url, strlen('data:image/svg+xml;base64,')));
    }

    public function test_it_renders_two_initials_locally(): void
    {
        $this->assertStringContainsString('>ÉT</text>', $this->svgFor('éditeur  test cabinet'));
    }

    public function test_it_escapes_markup_in_names(): void
    {
        $svg = $this->svgFor('<script> x');

        $this->assertStringNotContainsString('<script', $svg);
        $this->assertStringContainsString('&lt;X', $svg);
    }
}
