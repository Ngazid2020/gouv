<?php

namespace App\Http\Controllers;

use App\Models\AgendaEvent;
use App\Models\Article;
use App\Models\CabinetMember;
use App\Models\Commune;
use App\Models\Media;
use App\Models\Prefecture;
use App\Settings\GoverneurSettings;
use Inertia\Inertia;
use Inertia\Response;

class PublicController extends Controller
{
    public function home(GoverneurSettings $settings): Response
    {
        $communes = Commune::with(['prefecture', 'elus' => fn ($q) => $q->orderBy('ordre')])
            ->get()
            ->map(fn ($c) => [
                'id' => $c->id,
                'price' => $c->price,
                'slug' => $c->slug,
                'nom' => $c->nom,
                'svg_path' => $c->svg_path,
                'centroid_x' => $c->centroid_x,
                'centroid_y' => $c->centroid_y,
                'couleur' => $c->prefecture?->couleur,
                'prefecture' => $c->prefecture?->nom,
                'prefecture_id' => $c->prefecture_id,
                'est_chef_lieu' => $c->est_chef_lieu,
                'population' => $c->population,
                'foyers' => $c->foyers,
                'nb_conseillers' => $c->nb_conseillers,
                'nb_villages' => $c->nb_villages,
                'gouvernance' => $c->gouvernance,
                'atouts' => $c->atouts,
                'defis' => $c->defis,
                'elus' => $c->elus->map(fn ($e) => [
                    'id' => $e->id,
                    'nom' => $e->nom,
                    'role' => $e->role,
                    'ordre' => $e->ordre,
                    'photo' => $e->photo,
                ]),
            ]);

        $prefectures = Prefecture::select('id', 'nom', 'couleur', 'label_x', 'label_y', 'chef_lieu')->get();

        $actualites = Article::where('statut', 'publie')
            ->orderByDesc('date_publication')
            ->limit(3)
            ->get(['id', 'slug', 'type', 'categorie', 'titre', 'extrait', 'date_publication', 'est_a_la_une', 'media_principal']);

        $evenements = AgendaEvent::where('statut', 'public')
            ->where('date', '>=', now())
            ->orderBy('date')
            ->limit(3)
            ->get(['id', 'titre', 'date', 'lieu']);

        return Inertia::render('Home', [
            'citation'            => $settings->citation,
            'gouverneur_nom'      => $settings->nom,
            'gouverneur_titre'    => $settings->titre_fonction,
            'gouverneur_portrait' => $settings->portrait,
            'gouverneur_photo'    => $settings->photo,
            'communes' => $communes,
            'prefectures' => $prefectures,
            'actualites' => $actualites,
            'evenements' => $evenements,
        ]);
    }

    public function gouverneur(GoverneurSettings $settings): Response
    {
        return Inertia::render('Gouverneur', [
            'biographie' => $settings->biographie,
            'vision' => $settings->vision,
            'citation' => $settings->citation,
            'photo' => $settings->photo,
        ]);
    }

    public function cabinet(): Response
    {
        $membres = CabinetMember::orderBy('niveau')->orderBy('ordre')
            ->get(['id', 'slug', 'nom', 'role', 'niveau', 'email', 'telephone', 'photo', 'ordre']);

        return Inertia::render('Cabinet', ['membres' => $membres]);
    }

    public function communes(): Response
    {
        $communes = Commune::with(['prefecture', 'elus' => fn ($q) => $q->orderBy('ordre')])
            ->get()
            ->map(fn ($c) => [
                'id' => $c->id,
                'slug' => $c->slug,
                'nom' => $c->nom,
                'svg_path' => $c->svg_path,
                'centroid_x' => $c->centroid_x,
                'centroid_y' => $c->centroid_y,
                'couleur' => $c->prefecture?->couleur,
                'prefecture' => $c->prefecture?->nom,
                'prefecture_id' => $c->prefecture_id,
                'est_chef_lieu' => $c->est_chef_lieu,
                'population' => $c->population,
                'foyers' => $c->foyers,
                'nb_conseillers' => $c->nb_conseillers,
                'nb_villages' => $c->nb_villages,
                'gouvernance' => $c->gouvernance,
                'atouts' => $c->atouts,
                'defis' => $c->defis,
                'elus' => $c->elus->map(fn ($e) => [
                    'id' => $e->id,
                    'nom' => $e->nom,
                    'role' => $e->role,
                    'ordre' => $e->ordre,
                    'photo' => $e->photo,
                ]),
            ]);

        $prefectures = Prefecture::select('id', 'nom', 'couleur', 'label_x', 'label_y')->get();

        return Inertia::render('Communes', [
            'communes' => $communes,
            'prefectures' => $prefectures,
        ]);
    }

    public function commune(string $slug): Response
    {
        $commune = Commune::with(['prefecture', 'elus'])
            ->where('slug', $slug)
            ->firstOrFail();

        $articles = Article::where('statut', 'publie')
            ->where('commune_id', $commune->id)
            ->orderByDesc('date_publication')
            ->limit(4)
            ->get(['id', 'slug', 'titre', 'extrait', 'date_publication', 'type', 'categorie']);

        return Inertia::render('Commune', [
            'commune' => $commune,
            'articles' => $articles,
        ]);
    }

    public function actualites(): Response
    {
        $articles = Article::where('statut', 'publie')
            ->orderByDesc('date_publication')
            ->paginate(9, ['id', 'slug', 'type', 'categorie', 'titre', 'extrait', 'date_publication', 'est_a_la_une', 'media_principal']);

        $categories = Article::where('statut', 'publie')
            ->distinct()
            ->pluck('categorie')
            ->filter()
            ->values();

        return Inertia::render('Actualites', [
            'articles' => $articles,
            'categories' => $categories,
        ]);
    }

    public function article(string $slug): Response
    {
        $article = Article::with(['medias' => fn ($q) => $q->orderBy('ordre')])
            ->where('statut', 'publie')
            ->where('slug', $slug)
            ->firstOrFail();

        return Inertia::render('Article', ['article' => $article]);
    }

    public function mediatheque(): Response
    {
        $medias = Media::where('dans_mediatheque', true)
            ->orderBy('ordre')
            ->get(['id', 'type', 'titre', 'chemin', 'url', 'created_at']);

        $grouped = $medias->groupBy('type');

        return Inertia::render('Mediatheque', ['medias' => $grouped]);
    }

    public function agenda(): Response
    {
        $evenements = AgendaEvent::where('statut', 'public')
            ->orderBy('date')
            ->get(['id', 'titre', 'date', 'lieu', 'description']);

        return Inertia::render('Agenda', ['evenements' => $evenements]);
    }

    public function contact(): Response
    {
        $membres = CabinetMember::select('id', 'slug', 'nom', 'role', 'email')
            ->orderBy('niveau')
            ->orderBy('ordre')
            ->get();

        return Inertia::render('Contact', ['membres' => $membres]);
    }

    public function mentionsLegales(): Response
    {
        return Inertia::render('MentionsLegales');
    }

    public function confidentialite(): Response
    {
        return Inertia::render('Confidentialite');
    }
}
