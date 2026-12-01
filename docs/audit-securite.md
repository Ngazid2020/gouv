# Audit de sécurité — Portail du Gouvernorat de Ngazidja

- **Date :** 2026-08-18
- **Périmètre :** Laravel 12 · Filament 4.11 · Inertia/React (SSR) · MySQL · `spatie/laravel-permission`
- **Méthode :** revue de code statique (authentification, RBAC, contrôleurs, modèles, config, front React), audit des dépendances (`composer audit`, `npm audit`), reconnaissance dynamique non destructive (`artisan route:list`, sondes HTTP sur l'instance Herd `http://gouv.test`).
- **Limite :** pas de test dynamique authentifié avec injection de charges contre une instance de production. Les vulnérabilités applicatives ont été validées par revue de code et, pour certaines, par sonde HTTP.

## Verdict global

Base **saine** : requêtes Eloquent paramétrées (pas d'injection SQL), CSRF actif, RBAC par ressource cohérent, hachage bcrypt (12 tours), throttling du login, honeypot + throttle sur le contact, `.env` non commité, `password` masqué. **Aucune faille critique exploitable sans authentification depuis Internet.** Les points identifiés portaient sur une surface d'attaque inutile, du XSS stocké côté contenu, une escalade de privilège interne et du durcissement.

## Tableau de synthèse

| # | Sévérité | Vulnérabilité | Statut |
|---|----------|---------------|--------|
| 1 | 🟠 Élevé | Inscription publique ouverte (`/register`) | ✅ Corrigé |
| 2 | 🟠 Élevé | XSS stocké via contenu riche rendu brut (React) | ✅ Corrigé |
| 3 | 🟡 Moyen | Upload de SVG malveillant → XSS stocké | ✅ Corrigé |
| 4 | 🟡 Moyen | Un `administrateur` peut prendre le contrôle d'un `super-administrateur` | ✅ Corrigé |
| 5 | 🟡 Moyen | Aucun en-tête de sécurité HTTP (CSP, X-Frame-Options, HSTS…) | ✅ Corrigé |
| 6 | 🟡 Moyen | Dépendances PHP vulnérables (16 CVE : guzzle, psr7, commonmark) | ✅ Corrigé |
| 7 | 🔵 Faible | Config `.env` à durcir avant production | ⏳ À faire (déploiement) |
| 8 | 🔵 Faible | Dépendances npm de dev vulnérables | ✅ Corrigé (1 faible dev-only restante) |
| 9 | 🔵 Faible | Journal d'audit partiel (User/rôles non tracés) | ✅ Corrigé |

---

## Détail des vulnérabilités

### 🟠 1 — Inscription publique ouverte  ✅ Corrigé

**Constat.** Les routes `GET|POST /register` (scaffold Breeze) permettaient à n'importe qui de créer un compte dans la table `users` — la même table qui sert à l'authentification du back-office. Les nouveaux comptes n'obtenaient aucun rôle (donc pas d'accès admin), mais : pollution de la base, énumération d'utilisateurs via l'erreur `unique:users`, surface d'attaque inutile sur un portail d'État.

**Preuve.** Sonde HTTP « avant » : `GET /register` → **200**.

**Correctif appliqué.**
- Suppression des routes `register` dans `routes/auth.php`.
- Suppression de la page `resources/js/Pages/Auth/Register.jsx` et du lien dans `resources/js/Pages/Welcome.jsx`.
- Test de non-régression `tests/Feature/Auth/RegistrationTest.php` : vérifie que `/register` renvoie **404** et qu'aucun compte n'est créé.

**Vérification.** Sonde HTTP « après » : `GET /register` → **404**. `artisan route:list --path=register` → aucune route.

---

### 🟠 2 — XSS stocké via contenu riche rendu brut  ✅ Corrigé

**Constat.** Les champs `RichEditor` (`Article.contenu`, `GoverneurSettings.biographie` / `vision`) stockaient du HTML brut, rendu ensuite tel quel côté public via `dangerouslySetInnerHTML` (`resources/js/Pages/Article.jsx`, `Gouverneur.jsx`). Un utilisateur authentifié de rôle `editeur` pouvait soumettre du HTML arbitraire (en contournant la barre d'outils via la requête Livewire) → **XSS persistant** exécuté chez tous les visiteurs, y compris les administrateurs → vol de session, prise de contrôle du compte super-admin.

**Correctif appliqué.** Assainissement côté serveur **à l'enregistrement**, via `symfony/html-sanitizer` (déjà présent, dépendance transitive de Filament) :
- Nouveau service `app/Support/RichTextSanitizer.php` : liste blanche stricte alignée sur la barre d'outils (`p, br, strong, b, em, i, u, s, ul, ol, li, blockquote, h2, h3, span, a[href]`), schémas de liens limités à `http/https/mailto`, `rel="noopener noreferrer nofollow"` forcé sur les liens ; `script`, `style`, `iframe` supprimés avec leur contenu.
- `Article::contenu` : mutateur Eloquent qui assainit à chaque écriture (défense au niveau modèle).
- `GoverneurPage` : `dehydrateStateUsing()` sur `biographie` et `vision`.

**Vérification.** Test unitaire `tests/Unit/RichTextSanitizerTest.php` (5 cas) + validation manuelle : le payload
`<script>…</script><img onerror=…><a href="javascript:…"><iframe>` devient
`<p>Texte <strong>ok</strong></p><a rel="noopener noreferrer nofollow">clic</a><a href="https://ok.km" rel="noopener noreferrer nofollow">lien</a>`.

> Note : `Actualites.jsx` utilise aussi `dangerouslySetInnerHTML` mais uniquement sur les libellés de pagination Laravel (non contrôlés par l'utilisateur) → sans risque. Le JSON-LD de `SeoHead.jsx` est une constante statique → sans risque.

---

### 🟡 3 — Upload de SVG malveillant → XSS stocké  ✅ Corrigé

**Constat.** `MediaResource` acceptait `image/*` (donc `image/svg+xml`) et `ArticleResource`/`GoverneurPage` utilisaient `->image()` (SVG inclus). Les fichiers sont servis en même origine via `public/storage` : un SVG contenant du JavaScript s'exécute à l'ouverture.

**Correctif appliqué.** Liste blanche MIME explicite **sans SVG** (`image/png`, `image/jpeg`, `image/webp`, + `application/pdf` pour la médiathèque) sur tous les `FileUpload` : `MediaResource` (`chemin`), `ArticleResource` (`media_principal`), `GoverneurPage` (`portrait`, `photo`).

---

### 🟡 4 — Escalade de privilège `administrateur` → `super-administrateur`  ✅ Corrigé

**Constat.** Dans `UserResource`, le champ `password` était modifiable pour n'importe quel enregistrement et `canAccess()` autorisait le rôle `administrateur`. Un `administrateur` pouvait donc éditer le compte d'un `super-administrateur` (changer e-mail/mot de passe) et en prendre le contrôle.

**Correctif appliqué.** Gardes `canEdit()` / `canDelete()` (via `canManage()`) dans `UserResource` : un compte non super-administrateur ne peut ni modifier ni supprimer un compte super-administrateur. La suppression groupée exclut également les super-administrateurs pour les acteurs non super-admin.

---

### 🟡 5 — Aucun en-tête de sécurité HTTP  ✅ Corrigé

**Constat.** Aucune en-tête `Content-Security-Policy`, `X-Frame-Options`/`frame-ancestors`, `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`. De plus, `X-Powered-By: PHP/8.3.33` divulguait la version.

**Correctif appliqué.** Middleware global `app/Http/Middleware/SecurityHeaders.php` (enregistré dans `bootstrap/app.php`), appliqué à **toutes** les réponses (public + `/admin`) :
- `X-Frame-Options: SAMEORIGIN` (+ CSP `frame-ancestors 'self'`) — anti-clickjacking,
- `X-Content-Type-Options: nosniff`,
- `Referrer-Policy: strict-origin-when-cross-origin`,
- `Cross-Origin-Opener-Policy: same-origin`,
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), browsing-topics=()`,
- `Strict-Transport-Security` (envoyé uniquement en HTTPS),
- suppression de `X-Powered-By`,
- **CSP** : `default-src 'self'` ; `object-src 'none'` ; `base-uri 'self'` ; `form-action 'self'` ; `frame-ancestors 'self'` ; `img-src 'self' data: blob: https:` ; `font-src`/`style-src` avec Google Fonts.

`script-src`/`style-src` conservent `'unsafe-inline'`/`'unsafe-eval'` car requis par Ziggy (`@routes`), Filament, Livewire, Alpine.js et framer-motion. La CSP agit donc en **défense en profondeur** (blocage des origines externes, du framing, de l'injection de `<base>`/`form-action`) ; la protection XSS principale reste l'assainissement du contenu (#2). La CSP est automatiquement désactivée quand le serveur de dev Vite tourne (fichier `public/hot`) pour ne pas casser le HMR.

**Vérification.** Sondes HTTP sur `/` et `/admin/login` : toutes les en-têtes présentes, pages **200**, `X-Powered-By` absent. Analyse des origines référencées par `/admin/login` : toutes couvertes par la CSP (aucune ressource bloquée). *Reste conseillé : un parcours navigateur (connexion + création d'article) pour confirmer l'absence de violation CSP en console, curl n'exécutant pas le JS.*

> Compléments serveur recommandés : `expose_php = Off` (php.ini) et `server_tokens off` (nginx) pour masquer aussi `Server:`.

---

### 🟡 6 — Dépendances PHP vulnérables (16 CVE, 3 paquets)  ✅ Corrigé

**Constat (`composer audit`).**
- `guzzlehttp/guzzle` (9 avis, dont 1 *high* CVE-2026-69246 « host-based checks bypass ») : contournement de vérification d'hôte, périmètre de cookies incorrect, fuite de fragments d'URI dans `Referer`, DoS.
- `guzzlehttp/psr7` (1) : confusion d'hôte via validation d'URI faible.
- `league/commonmark` (6) : DoS (parsing quadratique, footnotes/headings), bypass du filtre `unsafe-link` (< 2.8.3).

**Correctif appliqué.** `composer update guzzlehttp/guzzle guzzlehttp/psr7 league/commonmark --with-all-dependencies` (mise à jour ciblée, faible churn).

**Vérification.** `composer audit` → « No security vulnerability advisories found. » ; suite de tests **30/30** au vert après mise à jour.

---

### 🔵 7 — Configuration à durcir avant production  ⏳ À faire (déploiement)

Le `.env` actuel est un fichier de développement (bien ignoré par git). À vérifier impérativement avant tout déploiement, sinon **critique** :
- `APP_DEBUG=true` → `false` (sinon fuite de traces, variables d'environnement, `APP_KEY`).
- `APP_ENV=local` → `production`.
- `DB_USERNAME=root` / `DB_PASSWORD=root` → identifiants dédiés à privilèges limités.
- `SESSION_SECURE_COOKIE` non défini → `true` (HTTPS) ; envisager `SESSION_ENCRYPT=true`.
- `MAIL_MAILER=log` → SMTP réel ; secrets S3 via gestionnaire de secrets.

Positifs : cookies `http_only=true`, `same_site=lax`, `AuthenticateSession` actif dans Filament.

---

### 🔵 8 — Dépendances npm de développement vulnérables  ✅ Corrigé (résiduel faible)

**Constat.** `npm audit` : 5 vulnérabilités — 2 critiques (`shell-quote` via `concurrently`), 2 hautes (`nanoid`, `postcss`), 1 faible (`esbuild`). **Toutes en `devDependencies`** (non embarquées en production).

**Correctif appliqué.** `npm audit fix` → passe de **5 vulnérabilités (2 critiques, 2 hautes, 1 faible) à 1 faible**.

**Résiduel.** `esbuild` (lecture de fichier arbitraire via le dev-server sous Windows) — dev-only ; son correctif complet exige un bump majeur de Vite (`npm audit fix --force`), non appliqué pour éviter une régression du build. À planifier lors d'une montée de version de Vite testée.

---

### 🔵 9 — Journal d'audit partiel  ✅ Corrigé

**Constat.** `owen-it/laravel-auditing` était actif sur `Article`, `AgendaEvent`, `CabinetMember` uniquement. **Non tracés** : `User` (changements de rôles !), `Commune`, `Prefecture`, `Elu`, `Media`, `ContactMessage`, réglages du gouverneur.

**Correctif appliqué.**
- `User` : trait `Auditable`, avec `password` et `remember_token` exclus du journal.
- **Rôles** : la relation pivot spatie ne déclenche aucun événement Eloquent. Nouvelle action `App\Actions\SyncUserRoles` (utilisée par `UserResource`) : un audit `roles_updated` avec les rôles avant/après, écrit seulement si l'ensemble change.
- `Commune`, `Prefecture`, `Elu`, `Media` : trait `Auditable`.
- `ContactMessage` : seul le traitement back-office est tracé (`updated`/`deleted`, champs `statut` et `cabinet_member_id`). Le contenu et les coordonnées des visiteurs ne sont pas recopiés (minimisation des données personnelles).
- Réglages du gouverneur (`spatie/laravel-settings`, non Eloquent) : listener `App\Listeners\AuditSettingsChanges` sur `SavingSettings`, audit `settings_updated` avec les seules propriétés modifiées (`auditable_id = 0`, `tags` = groupe).
- Tests : `tests/Feature/AuditTrailTest.php` (5 tests).

**Limites.** Un changement de rôle fait hors de `SyncUserRoles` (tinker, seeder, futur code appelant `assignRole` directement) n'est pas tracé : passer par l'action. Les audits ne sont pas consultables depuis le back-office (lecture en base uniquement).

---

### 🟢 10 — Double authentification du back-office  ✅ Ajouté (phase 5 du plan)

- 2FA par application TOTP (Google Authenticator, Authy, etc.) via le module natif de Filament 4 (`AppAuthentication`), avec codes de secours régénérables.
- **Obligatoire** pour tout compte accédant à `/admin` : sans 2FA configurée, toute page redirige vers `/admin/multi-factor-authentication/set-up`. Réglage : `ADMIN_MFA_REQUIRED` (défaut `true`), lu à l'enregistrement des routes : relancer `php artisan optimize` après changement.
- Secret et codes de secours **chiffrés** en base (casts `encrypted`), masqués à la sérialisation, **jamais écrits dans le journal d'audit** : seul l'état « activée / désactivée » y figure.
- Réinitialisation par un super-administrateur (action « Réinitialiser la 2FA » dans Utilisateurs, avec confirmation), jamais sur son propre compte ; tracée dans le journal.
- Page profil Filament (`/admin/profile`) : gestion de la 2FA et du mot de passe.
- Tests : `tests/Feature/MultiFactorAuthenticationTest.php` (redirection obligatoire, code exigé à la connexion, chiffrement, droits de réinitialisation).

---
### 🔴 11 — Nouvelles failles dans les dépendances (décembre 2026)  ✅ Corrigé

**Constat (01/12/2026).** De nouveaux avis ont été publiés depuis août : `composer audit` en signalait **54 sur 18 paquets**, dont `laravel/framework` (1 critique), `filament/*` (1 haute), `symfony/http-foundation`, `symfony/yaml`, `league/commonmark` (1 haute chacun), `symfony/html-sanitizer` (4 avis : bibliothèque utilisée par `RichTextSanitizer`), `livewire/livewire`. Côté npm, 11 failles dans les dépendances de développement (2 critiques, 5 hautes), aucune en production.

**Correctif appliqué.**
- `composer update` ciblé (sans changement de version majeure) : Laravel 12.62 → 12.74, Filament 4.11.7 → 4.17.3, Livewire 3.8.1 → 3.8.12, Symfony 7.4.x à jour, league/* à jour. Fichiers JS/CSS Filament republiés dans `public/`.
- `npm audit fix` (sans `--force`).
- Résultat : **`composer audit` et `npm audit` vierges.** Tests 50/50, build client + SSR OK, parcours du back-office et du site public dans Chrome sans erreur.
- Paquets abandonnés restants : `dragon-code/contracts`, `dragon-code/support`, `laravel-lang/native-currency-names` (dépendances de développement de `laravel-lang/common`, non chargées en production).

**Recommandation.** Lancer `composer audit` et `npm audit` à chaque déploiement (ou en CI) : cet écart de quatre mois a suffi à faire apparaître une faille critique.

---
## Résultats du pentest dynamique (non destructif)

| Test | Avant | Après correctifs |
|------|-------|------------------|
| `GET /register` | 200 (exposé) | **404** ✅ |
| `GET /admin` (non authentifié) | 302 → login ✅ | 302 → login ✅ |
| En-têtes de sécurité (`/` et `/admin/login`) | Absentes | **CSP + X-Frame-Options + nosniff + Referrer-Policy + Permissions-Policy + COOP** ✅ |
| Divulgation de version (`X-Powered-By`) | Présente | **Absente** ✅ (`Server:` nginx : à masquer côté serveur) |
| Cookies session | `httponly` + `samesite=lax` ✅ | idem ✅ |
| Assainissement contenu riche | Payload XSS stocké tel quel | Payload neutralisé ✅ |
| `composer audit` | 16 avis / 3 paquets | **0 avis** ✅ |
| `npm audit` | 5 (2 critiques, 2 hautes, 1 faible) | **1 faible** (dev-only) ✅ |

Suite de tests : **30 tests / 72 assertions — 100 % au vert** après tous les correctifs. Build front (client + SSR) : OK.

---

## Points positifs confirmés

- **Pas d'injection SQL** : tout passe par Eloquent paramétré.
- **Contact durci** : honeypot + `throttle:5,1` + validation stricte.
- **Login rate-limité** (5 tentatives) + throttle Filament natif.
- **RBAC par ressource** : chaque ressource Filament a un `canAccess()` avec la bonne liste de rôles.
- **CSRF** actif partout ; `.env` non commité ; `APP_KEY` non exposée.

---

## Correctifs appliqués (récapitulatif fichiers)

| Fichier | Changement |
|---------|-----------|
| `routes/auth.php` | Suppression des routes `register` |
| `resources/js/Pages/Auth/Register.jsx` | Supprimé |
| `resources/js/Pages/Welcome.jsx` | Lien « Register » retiré |
| `app/Support/RichTextSanitizer.php` | **Nouveau** — assainisseur HTML |
| `app/Models/Article.php` | Mutateur `contenu` (assainissement) |
| `app/Filament/Pages/GoverneurPage.php` | `dehydrateStateUsing` (bio/vision) + restriction SVG |
| `app/Filament/Resources/ArticleResource.php` | Restriction SVG (`media_principal`) |
| `app/Filament/Resources/MediaResource.php` | Restriction SVG (`chemin`) |
| `app/Filament/Resources/UserResource.php` | Gardes `canEdit`/`canDelete` anti-escalade |
| `app/Http/Middleware/SecurityHeaders.php` | **Nouveau** — en-têtes de sécurité + CSP |
| `bootstrap/app.php` | Enregistrement global de `SecurityHeaders` |
| `composer.lock` | Mise à jour guzzle / psr7 / commonmark (0 CVE) |
| `package-lock.json` | `npm audit fix` (critiques/hautes résolues) |
| `tests/Feature/Auth/RegistrationTest.php` | Test : inscription désactivée |
| `tests/Unit/RichTextSanitizerTest.php` | **Nouveau** — tests d'assainissement |
| `app/Models/{User,Commune,Prefecture,Elu,Media,ContactMessage}.php` | Trait `Auditable` (#9) |
| `app/Actions/SyncUserRoles.php` | **Nouveau** — synchro des rôles + audit `roles_updated` |
| `app/Listeners/AuditSettingsChanges.php` | **Nouveau** — audit des réglages du gouverneur |
| `tests/Feature/AuditTrailTest.php` | **Nouveau** — tests du journal d'audit |

## Prochaines étapes recommandées

1. Durcissement `.env` avant déploiement : `APP_DEBUG=false`, `APP_ENV=production`, identifiants DB dédiés, `SESSION_SECURE_COOKIE=true` (#7).
2. Masquer les versions serveur : `expose_php = Off` (php.ini), `server_tokens off` (nginx) (complément #5).
3. ~~Étendre le journal d'audit, en priorité sur `User`/rôles (#9).~~ Fait, avec un écran de consultation en lecture seule réservé au super-administrateur (`AuditResource`, menu Administration > Journal d'audit).
4. ~~Contrôle CSP du back-office (complément #5).~~ Fait par analyse serveur des 17 pages `/admin` (connecté en super-admin) : aucune ressource bloquée. **Correctif** : ajout de `frame-src` (YouTube nocookie, Vimeo), sans quoi les vidéos de la médiathèque publique étaient bloquées ; test `SecurityHeadersTest`. Avatar `ui-avatars.com` (requête tierce à chaque page) remplacé par `App\Filament\AvatarProviders\InitialsAvatarProvider` (SVG local). Vérification navigateur (01/12/2026) : éditeur riche OK. **Régression corrigée** : les aperçus d'image des champs d'upload (FilePond) étaient gris depuis la mise en place de la CSP, car FilePond crée un Web Worker depuis une URL `blob:`, bloquée faute de `worker-src`. Ajout de `worker-src 'self' blob:` (`script-src` inchangé, sans `blob:`) + test.
5. À terme : montée de version de Vite testée pour clore l'avis `esbuild` dev-only (#8).
