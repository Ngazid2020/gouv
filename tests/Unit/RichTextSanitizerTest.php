<?php

namespace Tests\Unit;

use App\Support\RichTextSanitizer;
use PHPUnit\Framework\TestCase;

class RichTextSanitizerTest extends TestCase
{
    public function test_it_removes_script_tags_and_their_content(): void
    {
        $out = RichTextSanitizer::clean('<p>ok</p><script>alert(document.cookie)</script>');

        $this->assertStringNotContainsString('<script', $out);
        $this->assertStringNotContainsString('alert', $out);
        $this->assertStringContainsString('<p>ok</p>', $out);
    }

    public function test_it_removes_event_handler_attributes(): void
    {
        $out = RichTextSanitizer::clean('<img src=x onerror="alert(1)">');

        $this->assertStringNotContainsString('onerror', (string) $out);
        $this->assertStringNotContainsString('<img', (string) $out);
    }

    public function test_it_strips_javascript_scheme_links(): void
    {
        $out = RichTextSanitizer::clean('<a href="javascript:alert(1)">x</a>');

        $this->assertStringNotContainsString('javascript:', (string) $out);
    }

    public function test_it_keeps_safe_formatting_and_links(): void
    {
        $out = RichTextSanitizer::clean('<p><strong>Gras</strong> <a href="https://gouv.km">lien</a></p>');

        $this->assertStringContainsString('<strong>Gras</strong>', $out);
        $this->assertStringContainsString('href="https://gouv.km"', $out);
        $this->assertStringContainsString('rel="noopener noreferrer nofollow"', $out);
    }

    public function test_it_passes_through_null_and_empty(): void
    {
        $this->assertNull(RichTextSanitizer::clean(null));
        $this->assertSame('', RichTextSanitizer::clean(''));
    }
}
