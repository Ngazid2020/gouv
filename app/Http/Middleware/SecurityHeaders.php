<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * En-têtes de sécurité HTTP appliqués à toutes les réponses (site public + /admin).
 *
 * La CSP est volontairement permissive sur script-src/style-src : Ziggy (@routes),
 * Filament, Livewire et Alpine.js nécessitent 'unsafe-inline'/'unsafe-eval', et
 * framer-motion applique des styles inline. Elle agit donc en défense en profondeur
 * (blocage des origines externes, du clickjacking, de l'injection de <base>/form-action) ;
 * la protection principale contre le XSS reste l'assainissement du contenu à
 * l'enregistrement (App\Support\RichTextSanitizer).
 */
class SecurityHeaders
{
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        $headers = $response->headers;

        $headers->set('X-Frame-Options', 'SAMEORIGIN');
        $headers->set('X-Content-Type-Options', 'nosniff');
        $headers->set('Referrer-Policy', 'strict-origin-when-cross-origin');
        $headers->set('X-Permitted-Cross-Domain-Policies', 'none');
        $headers->set('Cross-Origin-Opener-Policy', 'same-origin');
        $headers->set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), browsing-topics=()');

        if ($request->secure()) {
            $headers->set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
        }

        // CSP désactivée uniquement quand le serveur de dev Vite tourne (HMR),
        // sinon appliquée (assets compilés servis en même origine).
        if (! file_exists(public_path('hot'))) {
            $headers->set('Content-Security-Policy', $this->contentSecurityPolicy());
        }

        // Masque la version de PHP (compléter côté serveur : expose_php=Off, server_tokens off).
        $headers->remove('X-Powered-By');
        if (function_exists('header_remove')) {
            header_remove('X-Powered-By');
        }

        return $response;
    }

    private function contentSecurityPolicy(): string
    {
        return implode('; ', [
            "default-src 'self'",
            "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
            "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
            "font-src 'self' data: https://fonts.gstatic.com",
            "img-src 'self' data: blob: https:",
            "media-src 'self' https:",
            "connect-src 'self'",
            // FilePond (FileUpload Filament) génère ses aperçus d'image dans un Web Worker
            // créé depuis une URL blob: ; sans cette directive, worker-src retombe sur
            // script-src (sans blob:) et les aperçus restent gris.
            "worker-src 'self' blob:",
            // Lecteurs vidéo intégrés de la médiathèque (cf. MediathequeTabs.jsx : getEmbedUrl).
            "frame-src 'self' https://www.youtube-nocookie.com https://player.vimeo.com",
            "object-src 'none'",
            "base-uri 'self'",
            "form-action 'self'",
            "frame-ancestors 'self'",
        ]);
    }
}
