<?php

namespace App\Http\Middleware;

use App\Settings\GoverneurSettings;
use Illuminate\Http\Request;
use Inertia\Middleware;
use Tighten\Ziggy\Ziggy;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            // Langue active, utilisée par useTranslation() côté React (lang/{locale}.json).
            'locale' => app()->getLocale(),
            'auth' => [
                'user' => $request->user(),
            ],
            'ziggy' => fn () => [
                ...(new Ziggy)->toArray(),
                'location' => $request->url(),
            ],
            'gouverneurCitation' => fn () => app(GoverneurSettings::class)->citation,
            'flash' => [
                'success' => fn () => $request->session()->get('flash_success'),
            ],
        ];
    }
}
