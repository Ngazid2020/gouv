import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@inertiajs/react";
import { P as PublicLayout, S as SeoHead } from "./PublicLayout-CAYqzo9n.js";
import "react";
function Article({ article }) {
  return /* @__PURE__ */ jsxs(PublicLayout, { children: [
    /* @__PURE__ */ jsx(
      SeoHead,
      {
        title: `${article.titre} — Ngazidja`,
        description: article.extrait || "",
        image: article.media_principal ? `/storage/${article.media_principal}` : void 0,
        type: "article"
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "bg-azur-pale py-3 border-b border-ligne", children: /* @__PURE__ */ jsx("div", { className: "wrap", children: /* @__PURE__ */ jsxs("nav", { className: "text-sm text-gris flex gap-1 items-center font-label", children: [
      /* @__PURE__ */ jsx(Link, { href: "/actualites", className: "hover:text-bleu transition-colors", children: "Actualités" }),
      /* @__PURE__ */ jsx("span", { className: "mx-1", children: "›" }),
      /* @__PURE__ */ jsx("span", { className: "text-bleu-nuit line-clamp-1", children: article.titre })
    ] }) }) }),
    /* @__PURE__ */ jsx("article", { className: "py-14", children: /* @__PURE__ */ jsxs("div", { className: "wrap max-w-3xl", children: [
      /* @__PURE__ */ jsxs("header", { className: "mb-10", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
          article.type && /* @__PURE__ */ jsx("span", { className: "font-label text-xs uppercase tracking-wider px-3 py-1 rounded-full bg-azur-pale text-bleu font-semibold", children: article.type }),
          article.categorie && /* @__PURE__ */ jsx("span", { className: "font-label text-xs text-gris uppercase tracking-wider", children: article.categorie })
        ] }),
        /* @__PURE__ */ jsx("h1", { className: "font-serif text-3xl sm:text-4xl font-semibold text-bleu-nuit leading-tight mb-4", children: article.titre }),
        article.extrait && /* @__PURE__ */ jsx("p", { className: "text-lg text-gris leading-relaxed border-l-4 border-or pl-5 py-1", children: article.extrait }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-gris mt-4 font-label", children: formatDate(article.date_publication) })
      ] }),
      article.media_principal && /* @__PURE__ */ jsx("div", { className: "rounded-[18px] overflow-hidden mb-10", children: /* @__PURE__ */ jsx(
        "img",
        {
          src: `/storage/${article.media_principal}`,
          alt: article.titre,
          className: "w-full h-48 sm:h-72 object-cover"
        }
      ) }),
      article.contenu && /* @__PURE__ */ jsx(
        "div",
        {
          className: "prose prose-lg max-w-none text-bleu-nuit/80 leading-relaxed",
          dangerouslySetInnerHTML: { __html: article.contenu }
        }
      ),
      (article.medias || []).length > 0 && /* @__PURE__ */ jsxs("div", { className: "mt-12 pt-8 border-t border-ligne", children: [
        /* @__PURE__ */ jsx("h2", { className: "eyebrow mb-4", children: "Médias associés" }),
        /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-4", children: article.medias.filter((m) => m.type === "photo").map((m) => /* @__PURE__ */ jsx("div", { className: "rounded-[12px] overflow-hidden aspect-square bg-azur-pale", children: m.chemin && /* @__PURE__ */ jsx("img", { src: `/storage/${m.chemin}`, alt: m.titre, className: "w-full h-full object-cover" }) }, m.id)) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-12 pt-8 border-t border-ligne", children: /* @__PURE__ */ jsx(Link, { href: "/actualites", className: "btn-outline", children: "← Retour aux actualités" }) })
    ] }) })
  ] });
}
function formatDate(date) {
  if (!date) return "";
  return new Date(date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}
export {
  Article as default
};
