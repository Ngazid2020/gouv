<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SecurityHeadersTest extends TestCase
{
    use RefreshDatabase;

    public function test_security_headers_are_sent(): void
    {
        if (file_exists(public_path('hot'))) {
            $this->markTestSkipped('CSP désactivée pendant que Vite (HMR) tourne.');
        }

        $response = $this->get('/admin/login');

        $response->assertHeader('X-Frame-Options', 'SAMEORIGIN');
        $response->assertHeader('X-Content-Type-Options', 'nosniff');

        $csp = $response->headers->get('Content-Security-Policy');
        $this->assertStringContainsString("object-src 'none'", $csp);
        $this->assertStringContainsString("frame-ancestors 'self'", $csp);
    }

    public function test_csp_allows_mediatheque_video_players(): void
    {
        if (file_exists(public_path('hot'))) {
            $this->markTestSkipped('CSP désactivée pendant que Vite (HMR) tourne.');
        }

        $csp = $this->get('/admin/login')->headers->get('Content-Security-Policy');

        $this->assertStringContainsString('https://www.youtube-nocookie.com', $csp);
        $this->assertStringContainsString('https://player.vimeo.com', $csp);
    }

    public function test_csp_allows_filepond_preview_workers_without_opening_scripts_to_blob(): void
    {
        if (file_exists(public_path('hot'))) {
            $this->markTestSkipped('CSP désactivée pendant que Vite (HMR) tourne.');
        }

        $csp = $this->get('/admin/login')->headers->get('Content-Security-Policy');

        $this->assertStringContainsString("worker-src 'self' blob:", $csp);
        $this->assertMatchesRegularExpression('/script-src [^;]*/', $csp);
        preg_match('/script-src ([^;]*)/', $csp, $m);
        $this->assertStringNotContainsString('blob:', $m[1]);
    }
}
