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

export default function MentionsLegales() {
    return (
        <PublicLayout>
            <SeoHead title="Mentions légales — Gouvernorat de Ngazidja" description="Mentions légales du portail officiel du Gouvernorat de l'Île Autonome de Ngazidja." />

            {/* En-tête */}
            <div style={{ background: 'linear-gradient(120deg, #08457E 0%, #071A33 100%)', padding: '3.5rem 0 2.5rem' }}>
                <div className="wrap">
                    <p className="font-label text-[.72rem] uppercase tracking-widest mb-2" style={{ color: '#C8A24A' }}>Informations légales</p>
                    <h1 className="font-serif text-white" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 600 }}>Mentions légales</h1>
                </div>
            </div>

            {/* Contenu */}
            <div className="wrap py-14" style={{ maxWidth: '780px' }}>

                <Section titre="Éditeur du site">
                    <p><strong className="text-bleu-ng">Gouvernorat de l'Île Autonome de Ngazidja</strong></p>
                    <p>Palais du Gouvernorat — Mrodjuu, Moroni</p>
                    <p>Ngazidja — Union des Comores</p>
                </Section>

                <Section titre="Directeur de la publication">
                    <p>Le Gouverneur de l'Île Autonome de Ngazidja</p>
                </Section>

                <Section titre="Hébergeur">
                    <p><strong className="text-bleu-ng">Hostinger International Ltd.</strong></p>
                    <p>61 Lordou Vironos Street, 6023 Larnaca, Chypre</p>
                    <p><a href="https://www.hostinger.com" className="text-azur hover:underline" target="_blank" rel="noopener noreferrer">www.hostinger.com</a></p>
                </Section>

                <Section titre="Propriété intellectuelle">
                    <p>L'ensemble des contenus de ce site (textes, images, logos, graphismes, vidéos) est la propriété exclusive du Gouvernorat de l'Île Autonome de Ngazidja ou de ses ayants droit.</p>
                    <p>Toute reproduction, représentation, modification, publication ou adaptation de tout ou partie des éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite sans l'autorisation préalable et écrite du Gouvernorat.</p>
                </Section>

                <Section titre="Données personnelles">
                    <p>Le traitement des données à caractère personnel collectées sur ce site est décrit dans notre <Link href="/confidentialite" className="text-azur hover:underline">Politique de confidentialité</Link>.</p>
                </Section>

                <Section titre="Cookies">
                    <p>Ce site utilise des cookies strictement nécessaires à son fonctionnement (session, sécurité CSRF). Aucun cookie de pistage ou de profilage publicitaire n'est déposé sans votre consentement.</p>
                    <p>Pour en savoir plus, consultez notre <Link href="/confidentialite" className="text-azur hover:underline">Politique de confidentialité</Link>.</p>
                </Section>

                <Section titre="Liens hypertextes">
                    <p>Le Gouvernorat de Ngazidja ne peut être tenu responsable du contenu des sites tiers vers lesquels ce portail renvoie.</p>
                </Section>

                <Section titre="Contact">
                    <p>Pour toute question relative au présent site, vous pouvez nous contacter via le <Link href="/contact" className="text-azur hover:underline">formulaire de contact</Link>.</p>
                </Section>

                <p className="text-gris text-sm mt-8 border-t border-ligne pt-6">Dernière mise à jour : juillet 2026</p>
            </div>
        </PublicLayout>
    );
}
