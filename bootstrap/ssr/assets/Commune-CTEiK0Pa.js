import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@inertiajs/react";
import { P as PublicLayout, S as SeoHead } from "./PublicLayout-CQb5nNo3.js";
import "react";
import "framer-motion";
function Commune({ commune, articles }) {
  const elus = commune.elus || [];
  const maire = elus.find((e) => e.role === "maire");
  elus.filter((e) => e.role === "1er_adjoint" || e.role === "2e_adjoint");
  return /* @__PURE__ */ jsxs(PublicLayout, { children: [
    /* @__PURE__ */ jsx(
      SeoHead,
      {
        title: `Commune de ${commune.nom} — Ngazidja`,
        description: `Fiche de la commune de ${commune.nom}, préfecture de ${commune.prefecture?.nom || ""}, île de Ngazidja.`
      }
    ),
    /* @__PURE__ */ jsx(
      "section",
      {
        className: "py-16 text-white relative",
        style: { background: `linear-gradient(135deg, #071A33, ${commune.couleur || "#08457E"})` },
        children: /* @__PURE__ */ jsxs("div", { className: "wrap relative z-10", children: [
          /* @__PURE__ */ jsxs("nav", { className: "text-sm text-white/60 mb-4 flex gap-1 items-center font-label", children: [
            /* @__PURE__ */ jsx(Link, { href: "/communes", className: "hover:text-white transition-colors", children: "Communes" }),
            /* @__PURE__ */ jsx("span", { className: "mx-1", children: "›" }),
            /* @__PURE__ */ jsx("span", { className: "text-white", children: commune.nom })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "Commune" }),
          /* @__PURE__ */ jsx("h1", { className: "font-serif text-4xl sm:text-5xl font-semibold mt-1", children: commune.nom }),
          commune.prefecture && /* @__PURE__ */ jsxs("p", { className: "text-[#d4e3f4] mt-2", children: [
            "Préfecture de ",
            commune.prefecture.nom
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsx("section", { className: "py-12", children: /* @__PURE__ */ jsx("div", { className: "wrap", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-10", children: [
      /* @__PURE__ */ jsxs("div", { className: "lg:col-span-1 space-y-4", children: [
        commune.superficie && /* @__PURE__ */ jsx(StatCard, { label: "Superficie", value: `${commune.superficie} km²` }),
        commune.population && /* @__PURE__ */ jsx(StatCard, { label: "Population", value: commune.population?.toLocaleString("fr-FR") }),
        commune.chef_lieu && /* @__PURE__ */ jsx(StatCard, { label: "Chef-lieu", value: commune.chef_lieu }),
        maire && /* @__PURE__ */ jsx(StatCard, { label: "Maire", value: maire.nom })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "lg:col-span-2 space-y-8", children: [
        commune.gouvernance && /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h2", { className: "eyebrow", children: "Gouvernance" }),
          /* @__PURE__ */ jsx("p", { className: "text-bleu-nuit/80 leading-relaxed", children: commune.gouvernance })
        ] }),
        elus.length > 0 && /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h2", { className: "eyebrow mb-4", children: "Élus" }),
          /* @__PURE__ */ jsx("div", { className: "space-y-3", children: elus.map((e) => /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4 p-3 rounded-[12px] border border-ligne hover:bg-azur-pale transition-colors", children: [
            /* @__PURE__ */ jsx("div", { className: "w-9 h-9 rounded-full bg-azur-pale flex items-center justify-center text-sm font-serif font-semibold text-bleu-ng", children: initiales(e.nom) }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("p", { className: "font-semibold text-sm text-bleu-nuit", children: e.nom }),
              /* @__PURE__ */ jsx("p", { className: "text-xs text-gris", children: roleLabel(e.role) })
            ] })
          ] }, e.id)) })
        ] }),
        (commune.atouts?.length > 0 || commune.defis?.length > 0) && /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-6", children: [
          commune.atouts?.length > 0 && /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h2", { className: "eyebrow mb-3", children: "Atouts" }),
            /* @__PURE__ */ jsx("ul", { className: "space-y-2", children: commune.atouts.map((a, i) => /* @__PURE__ */ jsxs("li", { className: "flex items-start gap-2 text-sm text-bleu-nuit/80", children: [
              /* @__PURE__ */ jsx("span", { className: "mt-[3px] w-4 h-4 rounded-full bg-[#C8A24A]/20 flex-shrink-0 flex items-center justify-center", children: /* @__PURE__ */ jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-[#C8A24A] block" }) }),
              a
            ] }, i)) })
          ] }),
          commune.defis?.length > 0 && /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h2", { className: "eyebrow mb-3", children: "Défis" }),
            /* @__PURE__ */ jsx("ul", { className: "space-y-2", children: commune.defis.map((d, i) => /* @__PURE__ */ jsxs("li", { className: "flex items-start gap-2 text-sm text-bleu-nuit/80", children: [
              /* @__PURE__ */ jsx("span", { className: "mt-[3px] w-4 h-4 rounded-full bg-bleu-ng/10 flex-shrink-0 flex items-center justify-center", children: /* @__PURE__ */ jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-bleu-ng block" }) }),
              d
            ] }, i)) })
          ] })
        ] })
      ] })
    ] }) }) }),
    (articles || []).length > 0 && /* @__PURE__ */ jsx("section", { className: "py-12 bg-azur-pale", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsx("h2", { className: "section-title mb-8", children: "Actualités liées" }),
      /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5", children: articles.map((a) => /* @__PURE__ */ jsxs(Link, { href: `/actualites/${a.slug}`, className: "bg-white rounded-[18px] p-4 hover:shadow-md transition-shadow", children: [
        /* @__PURE__ */ jsx("p", { className: "font-serif text-sm font-semibold text-bleu-nuit mb-1 line-clamp-2", children: a.titre }),
        /* @__PURE__ */ jsx("p", { className: "text-xs text-gris", children: formatDate(a.date_publication) })
      ] }, a.id)) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "py-8", children: /* @__PURE__ */ jsx("div", { className: "wrap", children: /* @__PURE__ */ jsx(Link, { href: "/communes", className: "btn-outline", children: "← Retour à la carte" }) }) })
  ] });
}
function StatCard({ label, value }) {
  return /* @__PURE__ */ jsxs("div", { className: "bg-azur-pale rounded-[12px] p-4", children: [
    /* @__PURE__ */ jsx("p", { className: "eyebrow text-[0.65rem]", children: label }),
    /* @__PURE__ */ jsx("p", { className: "font-serif text-xl font-semibold text-bleu-nuit", children: value })
  ] });
}
function initiales(nom) {
  return (nom || "").split(" ").map((w) => w[0] || "").slice(0, 2).join("").toUpperCase();
}
function roleLabel(role) {
  const map = { maire: "Maire", "1er_adjoint": "1er Adjoint", "2e_adjoint": "2e Adjoint", conseiller: "Conseiller" };
  return map[role] ?? role;
}
function formatDate(date) {
  if (!date) return "";
  return new Date(date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}
export {
  Commune as default
};
