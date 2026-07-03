import PublicLayout from '@/Layouts/PublicLayout';
import SeoHead from '@/Components/SeoHead';
import { Link } from '@inertiajs/react';

function Section({ titre, children }) {
    return (
        <div className="mb-10">
            <h2 className="font-serif text-bleu-ng mb-3" style={{ fontSize: '1.35rem', fontWeight: 600 }}>{titre}</h2>
            <div className="text-gris leading-relaxed space-y-2" style={{ fontSize: '.97rem' }}>{children}</div>
        </div>
    );
}

function TableRow({ label, value }) {
    return (
        <tr className="border-b border-ligne">
            <td className="py-2 pr-4 font-semibold text-bleu-ng align-top whitespace-nowrap">{label}</td>
            <td className="py-2">{value}</td>
        </tr>
    );
}

export default function Confidentialite() {
    return (
        <PublicLayout>
            <SeoHead title="Politique de confidentialité — Gouvernorat de Ngazidja" description="Comment le Gouvernorat de Ngazidja traite vos données personnelles et respecte votre vie privée." />

            {/* En-tête */}
            <div style={{ background: 'linear-gradient(120deg, #08457E 0%, #071A33 100%)', padding: '3.5rem 0 2.5rem' }}>
                <div className="wrap">
                    <p className="font-label text-[.72rem] uppercase tracking-widest mb-2" style={{ color: '#C8A24A' }}>RGPD · Vie privée</p>
                    <h1 className="font-serif text-white" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 600 }}>Politique de confidentialité</h1>
                </div>
            </div>

            {/* Contenu */}
            <div className="wrap py-14" style={{ maxWidth: '780px' }}>

                <Section titre="Responsable du traitement">
                    <p><strong className="text-bleu-ng">Gouvernorat de l'Île Autonome de Ngazidja</strong></p>
                    <p>Palais du Gouvernorat — Mrodjuu, Moroni, Ngazidja — Union des Comores</p>
                    <p>Contact : via le <Link href="/contact" className="text-azur hover:underline">formulaire de contact</Link></p>
                </Section>

                <Section titre="Données collectées et finalités">
                    <p>Ce portail collecte uniquement les données nécessaires à son fonctionnement :</p>
                    <div className="overflow-x-auto mt-3">
                        <table className="w-full text-sm border border-ligne rounded-[12px] overflow-hidden">
                            <thead>
                                <tr style={{ background: '#f3f8fd' }}>
                                    <th className="text-left py-2 px-3 font-label uppercase tracking-wider text-[.68rem] text-bleu-ng">Donnée</th>
                                    <th className="text-left py-2 px-3 font-label uppercase tracking-wider text-[.68rem] text-bleu-ng">Finalité</th>
                                    <th className="text-left py-2 px-3 font-label uppercase tracking-wider text-[.68rem] text-bleu-ng">Durée de conservation</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-ligne">
                                {[
                                    ['Nom, email, message (formulaire de contact)', 'Traitement de votre demande par un membre du cabinet', '12 mois'],
                                    ['Logs serveur (adresse IP, pages visitées)', 'Sécurité et statistiques d\'usage anonymisées', '30 jours'],
                                    ['Cookie de session (CSRF)', 'Sécurité des formulaires — strictement nécessaire', 'Durée de la session'],
                                ].map(([d, f, c]) => (
                                    <tr key={d}>
                                        <td className="py-2 px-3 align-top">{d}</td>
                                        <td className="py-2 px-3 align-top">{f}</td>
                                        <td className="py-2 px-3 align-top whitespace-nowrap">{c}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Section>

                <Section titre="Base légale des traitements">
                    <p><strong className="text-bleu-ng">Formulaire de contact :</strong> votre consentement explicite (article 6.1.a du RGPD) au moment de l'envoi.</p>
                    <p><strong className="text-bleu-ng">Logs serveur :</strong> intérêt légitime du Gouvernorat à assurer la sécurité et la stabilité du service (article 6.1.f du RGPD).</p>
                    <p><strong className="text-bleu-ng">Cookie de session :</strong> strictement nécessaire au fonctionnement du site — aucun consentement requis (directive ePrivacy, art. 5.3).</p>
                </Section>

                <Section titre="Cookies et traceurs">
                    <p>Ce site n'utilise <strong>aucun cookie de pistage, de publicité ou d'analytics tiers</strong>.</p>
                    <p>Le seul cookie déposé est un cookie de session sécurisé (CSRF), indispensable à la protection des formulaires contre les attaques. Il est automatiquement supprimé à la fermeture du navigateur.</p>
                </Section>

                <Section titre="Vos droits">
                    <p>Conformément au RGPD, vous disposez des droits suivants sur vos données :</p>
                    <ul className="list-disc pl-5 space-y-1 mt-2">
                        <li><strong className="text-bleu-ng">Accès</strong> — obtenir une copie de vos données.</li>
                        <li><strong className="text-bleu-ng">Rectification</strong> — corriger des données inexactes.</li>
                        <li><strong className="text-bleu-ng">Effacement</strong> — demander la suppression de vos données.</li>
                        <li><strong className="text-bleu-ng">Opposition</strong> — vous opposer à un traitement basé sur l'intérêt légitime.</li>
                        <li><strong className="text-bleu-ng">Limitation</strong> — demander le gel d'un traitement.</li>
                        <li><strong className="text-bleu-ng">Portabilité</strong> — récupérer vos données dans un format structuré.</li>
                    </ul>
                    <p className="mt-3">Pour exercer ces droits, contactez-nous via le <Link href="/contact" className="text-azur hover:underline">formulaire de contact</Link>. Vous pouvez également introduire une réclamation auprès de l'autorité de protection des données compétente.</p>
                </Section>

                <Section titre="Sécurité">
                    <p>Le site est hébergé sur des serveurs sécurisés (Hostinger), les échanges sont chiffrés via HTTPS/TLS, et les formulaires sont protégés contre les attaques CSRF et les soumissions abusives (rate limiting, honeypot).</p>
                </Section>

                <Section titre="Modifications">
                    <p>Cette politique peut être mise à jour. La date de dernière révision est indiquée en bas de page. Nous vous invitons à la consulter régulièrement.</p>
                </Section>

                <p className="text-gris text-sm mt-8 border-t border-ligne pt-6">Dernière mise à jour : juillet 2026</p>
            </div>
        </PublicLayout>
    );
}
