import { jsx, jsxs } from "react/jsx-runtime";
import { Link } from "@inertiajs/react";
import { P as PublicLayout, S as SeoHead } from "./PublicLayout-CQb5nNo3.js";
import "react";
import "framer-motion";
function OrganigrammeCabinet({ membres }) {
  const byNiveau = {};
  (membres || []).forEach((m) => {
    const n = m.niveau || 3;
    if (!byNiveau[n]) byNiveau[n] = [];
    byNiveau[n].push(m);
  });
  const niveaux = Object.keys(byNiveau).sort((a, b) => a - b);
  return /* @__PURE__ */ jsx("div", { className: "space-y-10", children: niveaux.map((n) => /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("div", { className: `grid gap-5 ${byNiveau[n].length === 1 ? "grid-cols-1 max-w-xs mx-auto" : byNiveau[n].length === 2 ? "grid-cols-1 sm:grid-cols-2 max-w-xl mx-auto" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"}`, children: byNiveau[n].map((m) => /* @__PURE__ */ jsx(MemberCard, { membre: m }, m.id)) }) }, n)) });
}
function MemberCard({ membre: m }) {
  return /* @__PURE__ */ jsxs("div", { className: "bg-white border border-ligne rounded-[18px] p-5 flex gap-4 items-start shadow-soft hover:shadow-md transition-shadow", children: [
    /* @__PURE__ */ jsx("div", { className: "w-14 h-14 rounded-full bg-azur-pale flex items-center justify-center flex-shrink-0 overflow-hidden", children: m.photo ? /* @__PURE__ */ jsx("img", { src: `/storage/${m.photo}`, alt: m.nom, className: "w-full h-full object-cover" }) : /* @__PURE__ */ jsx("span", { className: "font-serif text-xl text-bleu-ng font-semibold", children: initiales(m.nom) }) }),
    /* @__PURE__ */ jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsx("h3", { className: "font-serif text-[1rem] font-semibold text-bleu-nuit leading-tight", children: m.nom }),
      /* @__PURE__ */ jsx("p", { className: "text-sm text-gris mt-0.5", children: m.role }),
      m.email && /* @__PURE__ */ jsx("a", { href: `mailto:${m.email}`, className: "text-xs text-azur hover:underline mt-1 block truncate", children: m.email })
    ] })
  ] });
}
function initiales(nom) {
  return (nom || "").split(" ").map((w) => w[0] || "").slice(0, 2).join("").toUpperCase();
}
function Cabinet({ membres }) {
  return /* @__PURE__ */ jsxs(PublicLayout, { children: [
    /* @__PURE__ */ jsx(
      SeoHead,
      {
        title: "Cabinet du Gouverneur — Ngazidja",
        description: "Composition et organigramme du Cabinet du Gouverneur de l'Île Autonome de Ngazidja."
      }
    ),
    /* @__PURE__ */ jsx("section", { className: "bg-gradient-to-br from-bleu-nuit to-bleu-ng text-white py-16", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "Organisation" }),
      /* @__PURE__ */ jsxs("h1", { className: "font-serif text-4xl sm:text-5xl font-semibold mt-1", children: [
        "Le Cabinet",
        /* @__PURE__ */ jsx("br", {}),
        "du Gouverneur"
      ] }),
      /* @__PURE__ */ jsx("p", { className: "text-[#d4e3f4] mt-4 max-w-xl", children: "Composition et organigramme du cabinet de l'île autonome de Ngazidja." })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "py-16", children: /* @__PURE__ */ jsx("div", { className: "wrap", children: (membres || []).length === 0 ? /* @__PURE__ */ jsx("p", { className: "text-center text-gris py-16", children: "Aucun membre du cabinet publié pour le moment." }) : /* @__PURE__ */ jsx(OrganigrammeCabinet, { membres }) }) }),
    /* @__PURE__ */ jsx("section", { className: "py-12 bg-azur-pale", children: /* @__PURE__ */ jsxs("div", { className: "wrap text-center", children: [
      /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "Prendre contact" }),
      /* @__PURE__ */ jsx("h2", { className: "section-title", children: "Contacter le Cabinet" }),
      /* @__PURE__ */ jsx("p", { className: "text-gris mb-6", children: "Adressez votre message directement au membre du cabinet concerné." }),
      /* @__PURE__ */ jsx(Link, { href: "/contact", className: "btn-or", children: "Écrire au Cabinet →" })
    ] }) })
  ] });
}
export {
  Cabinet as default
};
