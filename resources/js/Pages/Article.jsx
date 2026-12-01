import { useState } from 'react';
import { Link } from '@inertiajs/react';
import SeoHead from '@/Components/SeoHead';
import PublicLayout from '@/Layouts/PublicLayout';

export default function Article({ article }) {
    const medias = article.medias || [];
    const galerie   = medias.filter(m => m.type === 'galerie');
    const discours  = medias.filter(m => m.type === 'discours');
    const citations = medias.filter(m => m.type === 'citation');
    const documents = medias.filter(m => m.type === 'document');
    const hasMedias = medias.length > 0;

    return (
        <PublicLayout>
            <SeoHead
                title={`${article.titre} — Ngazidja`}
                description={article.extrait || ''}
                image={article.media_principal ? `/storage/${article.media_principal}` : undefined}
                type="article"
            />

            {/* Breadcrumb */}
            <div className="bg-azur-pale py-3 border-b border-ligne">
                <div className="wrap">
                    <nav className="text-sm text-gris flex gap-1 items-center font-label">
                        <Link href="/actualites" className="hover:text-bleu transition-colors">Actualités</Link>
                        <span className="mx-1">›</span>
                        <span className="text-bleu-nuit line-clamp-1">{article.titre}</span>
                    </nav>
                </div>
            </div>

            <article className="py-14">
                <div className="wrap max-w-3xl">
                    {/* Header */}
                    <header className="mb-10" data-reveal>
                        <div className="flex items-center gap-3 mb-4">
                            {article.type && (
                                <span className="font-label text-xs uppercase tracking-wider px-3 py-1 rounded-full bg-azur-pale text-bleu font-semibold">
                                    {article.type}
                                </span>
                            )}
                            {article.categorie && (
                                <span className="font-label text-xs text-gris uppercase tracking-wider">{article.categorie}</span>
                            )}
                        </div>
                        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-bleu-nuit leading-tight mb-4">
                            {article.titre}
                        </h1>
                        {article.extrait && (
                            <p className="text-lg text-gris leading-relaxed border-l-4 border-or pl-5 py-1">
                                {article.extrait}
                            </p>
                        )}
                        <p className="text-sm text-gris mt-4 font-label">{formatDate(article.date_publication)}</p>
                    </header>

                    {/* Image principale */}
                    {article.media_principal && (
                        <div className="rounded-[18px] overflow-hidden mb-10" data-reveal data-delay="1">
                            <img
                                src={`/storage/${article.media_principal}`}
                                alt={article.titre}
                                className="w-full h-48 sm:h-72 object-cover"
                            />
                        </div>
                    )}

                    {/* Contenu */}
                    {article.contenu && (
                        <div
                            data-reveal data-delay="2"
                            className="prose prose-lg max-w-none text-bleu-nuit/80 leading-relaxed"
                            dangerouslySetInnerHTML={{ __html: article.contenu }}
                        />
                    )}

                    {/* ── Médias associés ── */}
                    {hasMedias && (
                        <section data-reveal data-delay="3" className="mt-14 pt-10 border-t border-ligne space-y-10">
                            <h2 className="font-serif text-2xl text-bleu-nuit font-semibold">Médias associés</h2>

                            {/* Galerie photos / vidéos */}
                            {galerie.length > 0 && (
                                <div>
                                    <p className="font-label text-xs uppercase tracking-widest text-gris mb-4">Galerie</p>
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                        {galerie.map(m => <GalerieItem key={m.id} m={m} />)}
                                    </div>
                                </div>
                            )}

                            {/* Discours */}
                            {discours.length > 0 && (
                                <div>
                                    <p className="font-label text-xs uppercase tracking-widest text-gris mb-4">Discours</p>
                                    <div className="space-y-3">
                                        {discours.map(m => <DiscoursItem key={m.id} m={m} />)}
                                    </div>
                                </div>
                            )}

                            {/* Citations */}
                            {citations.length > 0 && (
                                <div>
                                    <p className="font-label text-xs uppercase tracking-widest text-gris mb-4">Citations</p>
                                    <div className="space-y-4">
                                        {citations.map(m => <CitationItem key={m.id} m={m} />)}
                                    </div>
                                </div>
                            )}

                            {/* Documents */}
                            {documents.length > 0 && (
                                <div>
                                    <p className="font-label text-xs uppercase tracking-widest text-gris mb-4">Documents</p>
                                    <div className="space-y-2">
                                        {documents.map(m => <DocumentItem key={m.id} m={m} />)}
                                    </div>
                                </div>
                            )}
                        </section>
                    )}

                    {/* Back */}
                    <div className="mt-12 pt-8 border-t border-ligne">
                        <Link href="/actualites" className="btn-outline">← Retour aux actualités</Link>
                    </div>
                </div>
            </article>
        </PublicLayout>
    );
}

/* ── Galerie item : photo ou vidéo ───────────────────────── */

function GalerieItem({ m }) {
    const [err, setErr] = useState(false);
    const url = m.url;
    const isVideo = url && (url.includes('youtube') || url.includes('youtu.be') || url.includes('vimeo'));
    const link = url || (m.chemin ? `/storage/${m.chemin}` : null);

    const inner = m.chemin && !err ? (
        <img
            src={`/storage/${m.chemin}`}
            alt={m.titre}
            onError={() => setErr(true)}
            className="w-full h-full object-cover"
        />
    ) : (
        <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-bleu/40">
            <IcoCamera />
            {m.titre && <span className="text-xs font-label text-center px-2 text-gris line-clamp-2">{m.titre}</span>}
        </div>
    );

    const wrapper = (
        <div className="relative rounded-[12px] overflow-hidden aspect-square bg-azur-pale group">
            {inner}
            {isVideo && (
                <div className="absolute inset-0 flex items-center justify-center bg-bleu-nuit/30 group-hover:bg-bleu-nuit/50 transition-colors">
                    <IcoPlay />
                </div>
            )}
            {m.titre && m.chemin && !err && (
                <div className="absolute bottom-0 left-0 right-0 px-3 py-2 text-xs text-white font-label line-clamp-1"
                    style={{ background: 'linear-gradient(to top,rgba(7,26,51,.7),transparent)' }}>
                    {m.titre}
                </div>
            )}
        </div>
    );

    return link ? (
        <a href={link} target="_blank" rel="noopener noreferrer" className="block">
            {wrapper}
        </a>
    ) : wrapper;
}

/* ── Discours item ───────────────────────────────────────── */

function DiscoursItem({ m }) {
    const link = m.url || (m.chemin ? `/storage/${m.chemin}` : null);
    return (
        <a
            href={link || '#'}
            target={link ? '_blank' : undefined}
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-4 rounded-[12px] border border-ligne bg-white hover:border-bleu hover:shadow-sm transition-all group"
        >
            <div className="shrink-0 w-10 h-10 rounded-full bg-azur-pale flex items-center justify-center text-bleu group-hover:bg-bleu group-hover:text-white transition-colors">
                <IcoMic />
            </div>
            <div className="min-w-0">
                <p className="font-serif text-bleu-nuit font-medium truncate">{m.titre}</p>
                <p className="text-xs text-gris font-label mt-0.5">
                    {m.url ? 'Voir la vidéo' : m.chemin ? 'Lire le document' : 'Transcription à venir'}
                </p>
            </div>
            {link && <IcoArrow className="shrink-0 text-gris group-hover:text-bleu transition-colors" />}
        </a>
    );
}

/* ── Citation item ───────────────────────────────────────── */

function CitationItem({ m }) {
    return (
        <blockquote className="relative pl-6 py-4 pr-4 bg-azur-pale rounded-r-[12px] border-l-4 border-or">
            <p className="font-serif text-lg text-bleu-nuit leading-relaxed italic">&laquo;&nbsp;{m.titre}&nbsp;&raquo;</p>
        </blockquote>
    );
}

/* ── Document item ───────────────────────────────────────── */

function DocumentItem({ m }) {
    const link = m.url || (m.chemin ? `/storage/${m.chemin}` : null);
    const isPdf = m.chemin?.toLowerCase().endsWith('.pdf') || m.url?.toLowerCase().includes('.pdf');
    return (
        <a
            href={link || '#'}
            target={link ? '_blank' : undefined}
            rel="noopener noreferrer"
            download={m.chemin ? m.titre : undefined}
            className="flex items-center gap-3 p-4 rounded-[12px] border border-ligne bg-white hover:border-bleu hover:shadow-sm transition-all group"
        >
            <div className="shrink-0 w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center">
                <IcoDoc isPdf={isPdf} />
            </div>
            <div className="min-w-0 flex-1">
                <p className="font-label text-sm text-bleu-nuit font-medium truncate">{m.titre}</p>
                <p className="text-xs text-gris mt-0.5">{isPdf ? 'PDF' : 'Document'} · {m.chemin ? 'Télécharger' : 'Lien externe'}</p>
            </div>
            <IcoDownload className="shrink-0 text-gris group-hover:text-bleu transition-colors" />
        </a>
    );
}

/* ── Icônes inline ───────────────────────────────────────── */

function IcoCamera() {
    return (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="3" y="7" width="18" height="13" rx="2"/>
            <path d="M8 7l2-3h4l2 3"/>
            <circle cx="12" cy="13" r="3.5"/>
        </svg>
    );
}
function IcoPlay() {
    return (
        <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(255,255,255,.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7Z"/></svg>
        </div>
    );
}
function IcoMic() {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="9" y="2" width="6" height="11" rx="3"/>
            <path d="M5 10a7 7 0 0 0 14 0M12 19v3M8 22h8"/>
        </svg>
    );
}
function IcoArrow({ className }) {
    return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
            <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
    );
}
function IcoDoc({ isPdf }) {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={isPdf ? '#dc2626' : '#2E8FD6'} strokeWidth="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
        </svg>
    );
}
function IcoDownload({ className }) {
    return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>
        </svg>
    );
}

function formatDate(date) {
    if (!date) return '';
    return new Date(date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
}
