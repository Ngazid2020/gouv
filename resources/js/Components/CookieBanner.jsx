import { useState, useEffect } from 'react';
import { Link } from '@inertiajs/react';

export default function CookieBanner() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem('gouv_cookie_consent');
        if (!consent) setVisible(true);
    }, []);

    function accept() {
        localStorage.setItem('gouv_cookie_consent', 'accepted');
        setVisible(false);
    }

    function refuse() {
        localStorage.setItem('gouv_cookie_consent', 'refused');
        setVisible(false);
    }

    if (!visible) return null;

    return (
        <div
            role="dialog"
            aria-label="Consentement aux cookies"
            style={{
                position: 'fixed',
                bottom: '1.25rem',
                left: '50%',
                transform: 'translateX(-50%)',
                width: 'min(calc(100% - 2rem), 680px)',
                background: '#071A33',
                border: '1px solid rgba(255,255,255,.1)',
                borderRadius: '18px',
                padding: '1.25rem 1.5rem',
                boxShadow: '0 24px 60px -16px rgba(0,0,0,.6)',
                zIndex: 9999,
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
            }}
        >
            {/* Icône + texte */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <div style={{ flexShrink: 0, width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(200,162,74,.15)', display: 'grid', placeItems: 'center' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C8A24A" strokeWidth="2" aria-hidden="true">
                        <path d="M12 22C17.5 22 22 17.5 22 12C21.3 12.1 20.7 12 20.1 11.7C19 11.1 18.4 9.9 18.5 8.7C17.3 8.8 16.1 8.2 15.5 7.1C15.1 6.4 15 5.6 15.2 4.9C14.2 4.3 13 4 12 4C6.5 4 2 8.5 2 14C2 17.3 3.8 20.2 6.5 21.6"/>
                        <circle cx="8.5" cy="10.5" r="1.5" fill="#C8A24A" stroke="none"/>
                        <circle cx="14" cy="16" r="1.5" fill="#C8A24A" stroke="none"/>
                        <circle cx="9.5" cy="15.5" r="1" fill="#C8A24A" stroke="none"/>
                    </svg>
                </div>
                <div>
                    <p style={{ color: '#fff', fontWeight: 600, fontSize: '.95rem', marginBottom: '.3rem' }}>
                        Ce site utilise des cookies
                    </p>
                    <p style={{ color: '#9ab0c8', fontSize: '.84rem', lineHeight: 1.5 }}>
                        Nous utilisons uniquement des cookies strictement nécessaires au fonctionnement du site (session sécurisée). Aucun cookie publicitaire ou de pistage n'est déposé.{' '}
                        <Link href="/confidentialite" style={{ color: '#C8A24A', textDecoration: 'underline' }}>
                            En savoir plus
                        </Link>
                    </p>
                </div>
            </div>

            {/* Boutons */}
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
                <button
                    onClick={refuse}
                    style={{ fontFamily: 'Archivo, sans-serif', fontSize: '.8rem', fontWeight: 600, letterSpacing: '.06em', textTransform: 'uppercase', padding: '.55rem 1.1rem', borderRadius: '999px', border: '1.5px solid rgba(255,255,255,.2)', color: '#9ab0c8', background: 'transparent', cursor: 'pointer' }}
                >
                    Refuser
                </button>
                <button
                    onClick={accept}
                    style={{ fontFamily: 'Archivo, sans-serif', fontSize: '.8rem', fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', padding: '.55rem 1.3rem', borderRadius: '999px', background: 'linear-gradient(135deg, #C8A24A, #E3C878)', color: '#3a2c06', border: 'none', cursor: 'pointer', boxShadow: '0 6px 20px -8px rgba(200,162,74,.7)' }}
                >
                    Accepter
                </button>
            </div>
        </div>
    );
}
