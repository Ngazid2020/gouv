import { jsxs, jsx } from "react/jsx-runtime";
import { router, Link } from "@inertiajs/react";
import { P as PublicLayout, S as SeoHead } from "./PublicLayout-CQb5nNo3.js";
import { useState } from "react";
import "framer-motion";
function FiltreActualites({ categories, actif, onChange }) {
  return /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-2", children: [
    /* @__PURE__ */ jsx(
      "button",
      {
        onClick: () => onChange(null),
        className: `btn-pill text-xs px-4 py-2 ${!actif ? "bg-bleu-ng text-white" : "bg-azur-pale text-bleu-nuit hover:bg-gris-clair"}`,
        children: "Toutes"
      }
    ),
    (categories || []).map((cat) => /* @__PURE__ */ jsx(
      "button",
      {
        onClick: () => onChange(cat),
        className: `btn-pill text-xs px-4 py-2 ${actif === cat ? "bg-bleu-ng text-white" : "bg-azur-pale text-bleu-nuit hover:bg-gris-clair"}`,
        children: cat
      },
      cat
    ))
  ] });
}
function Actualites({ articles, categories }) {
  const [filtre, setFiltre] = useState(null);
  const items = articles?.data || [];
  const filtered = filtre ? items.filter((a) => a.categorie === filtre) : items;
  const pagination = articles || {};
  return /* @__PURE__ */ jsxs(PublicLayout, { children: [
    /* @__PURE__ */ jsx(
      SeoHead,
      {
        title: "Actualités — Ngazidja",
        description: "Toute l'actualité du Gouvernorat de l'Île Autonome de Ngazidja : gouvernance, communes, économie, culture."
      }
    ),
    /* @__PURE__ */ jsx("section", { className: "bg-gradient-to-br from-bleu-nuit to-bleu-ng text-white py-16", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "Actualités" }),
      /* @__PURE__ */ jsx("h1", { className: "font-serif text-4xl sm:text-5xl font-semibold mt-1", children: "Toutes les actualités" })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "py-12", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsx("div", { className: "mb-8", children: /* @__PURE__ */ jsx(FiltreActualites, { categories, actif: filtre, onChange: setFiltre }) }),
      filtered.length === 0 ? /* @__PURE__ */ jsx("p", { className: "text-center text-gris py-16", children: "Aucun article disponible." }) : /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6", children: filtered.map((a) => /* @__PURE__ */ jsx(ArticleCard, { article: a }, a.id)) }),
      !filtre && pagination.last_page > 1 && /* @__PURE__ */ jsx("div", { className: "flex justify-center gap-2 mt-12", children: pagination.links?.map((link, i) => /* @__PURE__ */ jsx(
        "button",
        {
          disabled: !link.url,
          onClick: () => link.url && router.visit(link.url),
          className: `min-w-[2.5rem] h-10 px-3 rounded-full text-sm font-semibold transition-colors ${link.active ? "bg-bleu-ng text-white" : link.url ? "bg-azur-pale text-bleu-nuit hover:bg-bleu-ng/10" : "bg-transparent text-gris/40 cursor-default"}`,
          dangerouslySetInnerHTML: { __html: link.label }
        },
        i
      )) })
    ] }) })
  ] });
}
function ArticleCard({ article: a }) {
  const typeColors = { video: "bg-bleu text-white", photo: "bg-vert text-white", info: "bg-or text-bleu-nuit" };
  return /* @__PURE__ */ jsxs(Link, { href: `/actualites/${a.slug}`, className: "group block bg-white border border-ligne rounded-[18px] overflow-hidden hover:shadow-md transition-shadow", children: [
    /* @__PURE__ */ jsx("div", { className: "bg-azur-pale h-40 flex items-center justify-center overflow-hidden", children: a.media_principal ? /* @__PURE__ */ jsx("img", { src: `/storage/${a.media_principal}`, alt: a.titre, className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" }) : /* @__PURE__ */ jsx("div", { className: "opacity-30 text-azur", children: /* @__PURE__ */ jsxs("svg", { className: "w-12 h-12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", children: [
      /* @__PURE__ */ jsx("rect", { x: "3", y: "3", width: "18", height: "18", rx: "3" }),
      /* @__PURE__ */ jsx("path", { d: "M3 9l4-4 4 4 4-4 4 4" })
    ] }) }) }),
    /* @__PURE__ */ jsxs("div", { className: "p-5", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
        a.type && /* @__PURE__ */ jsx("span", { className: `font-label text-[0.65rem] uppercase tracking-wider px-2 py-0.5 rounded-full ${typeColors[a.type] || "bg-azur-pale text-bleu"}`, children: a.type }),
        a.categorie && /* @__PURE__ */ jsx("span", { className: "text-xs text-gris", children: a.categorie })
      ] }),
      /* @__PURE__ */ jsx("h3", { className: "font-serif text-[1rem] font-semibold text-bleu-nuit mb-2 leading-tight group-hover:text-bleu transition-colors line-clamp-2", children: a.titre }),
      /* @__PURE__ */ jsx("p", { className: "text-sm text-gris line-clamp-2", children: a.extrait }),
      /* @__PURE__ */ jsx("p", { className: "text-xs text-gris/60 mt-3 font-label", children: formatDate(a.date_publication) })
    ] })
  ] });
}
function formatDate(date) {
  if (!date) return "";
  return new Date(date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}
export {
  Actualites as default
};
