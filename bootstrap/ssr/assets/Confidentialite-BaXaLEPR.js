import { jsxs, jsx } from "react/jsx-runtime";
import { P as PublicLayout, S as SeoHead } from "./PublicLayout-CQb5nNo3.js";
import { Link } from "@inertiajs/react";
import "react";
import "framer-motion";
function Section({ titre, children }) {
  return /* @__PURE__ */ jsxs("div", { className: "mb-10", children: [
    /* @__PURE__ */ jsx("h2", { className: "font-serif text-bleu-ng mb-3", style: { fontSize: "1.35rem", fontWeight: 600 }, children: titre }),
    /* @__PURE__ */ jsx("div", { className: "text-gris leading-relaxed space-y-2", style: { fontSize: ".97rem" }, children })
  ] });
}
function Confidentialite() {
  return /* @__PURE__ */ jsxs(PublicLayout, { children: [
    /* @__PURE__ */ jsx(SeoHead, { title: "Politique de confidentialité — Gouvernorat de Ngazidja", description: "Comment le Gouvernorat de Ngazidja traite vos données personnelles et respecte votre vie privée." }),
    /* @__PURE__ */ jsx("div", { style: { background: "linear-gradient(120deg, #08457E 0%, #071A33 100%)", padding: "3.5rem 0 2.5rem" }, children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsx("p", { className: "font-label text-[.72rem] uppercase tracking-widest mb-2", style: { color: "#C8A24A" }, children: "RGPD · Vie privée" }),
      /* @__PURE__ */ jsx("h1", { className: "font-serif text-white", style: { fontSize: "clamp(1.8rem, 4vw, 2.6rem)", fontWeight: 600 }, children: "Politique de confidentialité" })
    ] }) }),
    /* @__PURE__ */ jsxs("div", { className: "wrap py-14", style: { maxWidth: "780px" }, children: [
      /* @__PURE__ */ jsxs(Section, { titre: "Responsable du traitement", children: [
        /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx("strong", { className: "text-bleu-ng", children: "Gouvernorat de l'Île Autonome de Ngazidja" }) }),
        /* @__PURE__ */ jsx("p", { children: "Palais du Gouvernorat — Mrodjuu, Moroni, Ngazidja — Union des Comores" }),
        /* @__PURE__ */ jsxs("p", { children: [
          "Contact : via le ",
          /* @__PURE__ */ jsx(Link, { href: "/contact", className: "text-azur hover:underline", children: "formulaire de contact" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs(Section, { titre: "Données collectées et finalités", children: [
        /* @__PURE__ */ jsx("p", { children: "Ce portail collecte uniquement les données nécessaires à son fonctionnement :" }),
        /* @__PURE__ */ jsx("div", { className: "overflow-x-auto mt-3", children: /* @__PURE__ */ jsxs("table", { className: "w-full text-sm border border-ligne rounded-[12px] overflow-hidden", children: [
          /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { style: { background: "#f3f8fd" }, children: [
            /* @__PURE__ */ jsx("th", { className: "text-left py-2 px-3 font-label uppercase tracking-wider text-[.68rem] text-bleu-ng", children: "Donnée" }),
            /* @__PURE__ */ jsx("th", { className: "text-left py-2 px-3 font-label uppercase tracking-wider text-[.68rem] text-bleu-ng", children: "Finalité" }),
            /* @__PURE__ */ jsx("th", { className: "text-left py-2 px-3 font-label uppercase tracking-wider text-[.68rem] text-bleu-ng", children: "Durée de conservation" })
          ] }) }),
          /* @__PURE__ */ jsx("tbody", { className: "divide-y divide-ligne", children: [
            ["Nom, email, message (formulaire de contact)", "Traitement de votre demande par un membre du cabinet", "12 mois"],
            ["Logs serveur (adresse IP, pages visitées)", "Sécurité et statistiques d'usage anonymisées", "30 jours"],
            ["Cookie de session (CSRF)", "Sécurité des formulaires — strictement nécessaire", "Durée de la session"]
          ].map(([d, f, c]) => /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("td", { className: "py-2 px-3 align-top", children: d }),
            /* @__PURE__ */ jsx("td", { className: "py-2 px-3 align-top", children: f }),
            /* @__PURE__ */ jsx("td", { className: "py-2 px-3 align-top whitespace-nowrap", children: c })
          ] }, d)) })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxs(Section, { titre: "Base légale des traitements", children: [
        /* @__PURE__ */ jsxs("p", { children: [
          /* @__PURE__ */ jsx("strong", { className: "text-bleu-ng", children: "Formulaire de contact :" }),
          " votre consentement explicite (article 6.1.a du RGPD) au moment de l'envoi."
        ] }),
        /* @__PURE__ */ jsxs("p", { children: [
          /* @__PURE__ */ jsx("strong", { className: "text-bleu-ng", children: "Logs serveur :" }),
          " intérêt légitime du Gouvernorat à assurer la sécurité et la stabilité du service (article 6.1.f du RGPD)."
        ] }),
        /* @__PURE__ */ jsxs("p", { children: [
          /* @__PURE__ */ jsx("strong", { className: "text-bleu-ng", children: "Cookie de session :" }),
          " strictement nécessaire au fonctionnement du site — aucun consentement requis (directive ePrivacy, art. 5.3)."
        ] })
      ] }),
      /* @__PURE__ */ jsxs(Section, { titre: "Cookies et traceurs", children: [
        /* @__PURE__ */ jsxs("p", { children: [
          "Ce site n'utilise ",
          /* @__PURE__ */ jsx("strong", { children: "aucun cookie de pistage, de publicité ou d'analytics tiers" }),
          "."
        ] }),
        /* @__PURE__ */ jsx("p", { children: "Le seul cookie déposé est un cookie de session sécurisé (CSRF), indispensable à la protection des formulaires contre les attaques. Il est automatiquement supprimé à la fermeture du navigateur." })
      ] }),
      /* @__PURE__ */ jsxs(Section, { titre: "Vos droits", children: [
        /* @__PURE__ */ jsx("p", { children: "Conformément au RGPD, vous disposez des droits suivants sur vos données :" }),
        /* @__PURE__ */ jsxs("ul", { className: "list-disc pl-5 space-y-1 mt-2", children: [
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("strong", { className: "text-bleu-ng", children: "Accès" }),
            " — obtenir une copie de vos données."
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("strong", { className: "text-bleu-ng", children: "Rectification" }),
            " — corriger des données inexactes."
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("strong", { className: "text-bleu-ng", children: "Effacement" }),
            " — demander la suppression de vos données."
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("strong", { className: "text-bleu-ng", children: "Opposition" }),
            " — vous opposer à un traitement basé sur l'intérêt légitime."
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("strong", { className: "text-bleu-ng", children: "Limitation" }),
            " — demander le gel d'un traitement."
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("strong", { className: "text-bleu-ng", children: "Portabilité" }),
            " — récupérer vos données dans un format structuré."
          ] })
        ] }),
        /* @__PURE__ */ jsxs("p", { className: "mt-3", children: [
          "Pour exercer ces droits, contactez-nous via le ",
          /* @__PURE__ */ jsx(Link, { href: "/contact", className: "text-azur hover:underline", children: "formulaire de contact" }),
          ". Vous pouvez également introduire une réclamation auprès de l'autorité de protection des données compétente."
        ] })
      ] }),
      /* @__PURE__ */ jsx(Section, { titre: "Sécurité", children: /* @__PURE__ */ jsx("p", { children: "Le site est hébergé sur des serveurs sécurisés (Hostinger), les échanges sont chiffrés via HTTPS/TLS, et les formulaires sont protégés contre les attaques CSRF et les soumissions abusives (rate limiting, honeypot)." }) }),
      /* @__PURE__ */ jsx(Section, { titre: "Modifications", children: /* @__PURE__ */ jsx("p", { children: "Cette politique peut être mise à jour. La date de dernière révision est indiquée en bas de page. Nous vous invitons à la consulter régulièrement." }) }),
      /* @__PURE__ */ jsx("p", { className: "text-gris text-sm mt-8 border-t border-ligne pt-6", children: "Dernière mise à jour : juillet 2026" })
    ] })
  ] });
}
export {
  Confidentialite as default
};
