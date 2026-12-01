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
function MentionsLegales() {
  return /* @__PURE__ */ jsxs(PublicLayout, { children: [
    /* @__PURE__ */ jsx(SeoHead, { title: "Mentions légales — Gouvernorat de Ngazidja", description: "Mentions légales du portail officiel du Gouvernorat de l'Île Autonome de Ngazidja." }),
    /* @__PURE__ */ jsx("div", { style: { background: "linear-gradient(120deg, #08457E 0%, #071A33 100%)", padding: "3.5rem 0 2.5rem" }, children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsx("p", { className: "font-label text-[.72rem] uppercase tracking-widest mb-2", style: { color: "#C8A24A" }, children: "Informations légales" }),
      /* @__PURE__ */ jsx("h1", { className: "font-serif text-white", style: { fontSize: "clamp(1.8rem, 4vw, 2.6rem)", fontWeight: 600 }, children: "Mentions légales" })
    ] }) }),
    /* @__PURE__ */ jsxs("div", { className: "wrap py-14", style: { maxWidth: "780px" }, children: [
      /* @__PURE__ */ jsxs(Section, { titre: "Éditeur du site", children: [
        /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx("strong", { className: "text-bleu-ng", children: "Gouvernorat de l'Île Autonome de Ngazidja" }) }),
        /* @__PURE__ */ jsx("p", { children: "Palais du Gouvernorat — Mrodjuu, Moroni" }),
        /* @__PURE__ */ jsx("p", { children: "Ngazidja — Union des Comores" })
      ] }),
      /* @__PURE__ */ jsx(Section, { titre: "Directeur de la publication", children: /* @__PURE__ */ jsx("p", { children: "Le Gouverneur de l'Île Autonome de Ngazidja" }) }),
      /* @__PURE__ */ jsxs(Section, { titre: "Hébergeur", children: [
        /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx("strong", { className: "text-bleu-ng", children: "Hostinger International Ltd." }) }),
        /* @__PURE__ */ jsx("p", { children: "61 Lordou Vironos Street, 6023 Larnaca, Chypre" }),
        /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx("a", { href: "https://www.hostinger.com", className: "text-azur hover:underline", target: "_blank", rel: "noopener noreferrer", children: "www.hostinger.com" }) })
      ] }),
      /* @__PURE__ */ jsxs(Section, { titre: "Propriété intellectuelle", children: [
        /* @__PURE__ */ jsx("p", { children: "L'ensemble des contenus de ce site (textes, images, logos, graphismes, vidéos) est la propriété exclusive du Gouvernorat de l'Île Autonome de Ngazidja ou de ses ayants droit." }),
        /* @__PURE__ */ jsx("p", { children: "Toute reproduction, représentation, modification, publication ou adaptation de tout ou partie des éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite sans l'autorisation préalable et écrite du Gouvernorat." })
      ] }),
      /* @__PURE__ */ jsx(Section, { titre: "Données personnelles", children: /* @__PURE__ */ jsxs("p", { children: [
        "Le traitement des données à caractère personnel collectées sur ce site est décrit dans notre ",
        /* @__PURE__ */ jsx(Link, { href: "/confidentialite", className: "text-azur hover:underline", children: "Politique de confidentialité" }),
        "."
      ] }) }),
      /* @__PURE__ */ jsxs(Section, { titre: "Cookies", children: [
        /* @__PURE__ */ jsx("p", { children: "Ce site utilise des cookies strictement nécessaires à son fonctionnement (session, sécurité CSRF). Aucun cookie de pistage ou de profilage publicitaire n'est déposé sans votre consentement." }),
        /* @__PURE__ */ jsxs("p", { children: [
          "Pour en savoir plus, consultez notre ",
          /* @__PURE__ */ jsx(Link, { href: "/confidentialite", className: "text-azur hover:underline", children: "Politique de confidentialité" }),
          "."
        ] })
      ] }),
      /* @__PURE__ */ jsx(Section, { titre: "Liens hypertextes", children: /* @__PURE__ */ jsx("p", { children: "Le Gouvernorat de Ngazidja ne peut être tenu responsable du contenu des sites tiers vers lesquels ce portail renvoie." }) }),
      /* @__PURE__ */ jsx(Section, { titre: "Contact", children: /* @__PURE__ */ jsxs("p", { children: [
        "Pour toute question relative au présent site, vous pouvez nous contacter via le ",
        /* @__PURE__ */ jsx(Link, { href: "/contact", className: "text-azur hover:underline", children: "formulaire de contact" }),
        "."
      ] }) }),
      /* @__PURE__ */ jsx("p", { className: "text-gris text-sm mt-8 border-t border-ligne pt-6", children: "Dernière mise à jour : juillet 2026" })
    ] })
  ] });
}
export {
  MentionsLegales as default
};
