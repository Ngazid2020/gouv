import { jsxs, jsx } from "react/jsx-runtime";
import { useState } from "react";
import { Link } from "@inertiajs/react";
import { P as PublicLayout, S as SeoHead } from "./PublicLayout-CQb5nNo3.js";
import "framer-motion";
function Article({ article }) {
  const medias = article.medias || [];
  const galerie = medias.filter((m) => m.type === "galerie");
  const discours = medias.filter((m) => m.type === "discours");
  const citations = medias.filter((m) => m.type === "citation");
  const documents = medias.filter((m) => m.type === "document");
  const hasMedias = medias.length > 0;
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
      /* @__PURE__ */ jsxs("header", { className: "mb-10", "data-reveal": true, children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
          article.type && /* @__PURE__ */ jsx("span", { className: "font-label text-xs uppercase tracking-wider px-3 py-1 rounded-full bg-azur-pale text-bleu font-semibold", children: article.type }),
          article.categorie && /* @__PURE__ */ jsx("span", { className: "font-label text-xs text-gris uppercase tracking-wider", children: article.categorie })
        ] }),
        /* @__PURE__ */ jsx("h1", { className: "font-serif text-3xl sm:text-4xl font-semibold text-bleu-nuit leading-tight mb-4", children: article.titre }),
        article.extrait && /* @__PURE__ */ jsx("p", { className: "text-lg text-gris leading-relaxed border-l-4 border-or pl-5 py-1", children: article.extrait }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-gris mt-4 font-label", children: formatDate(article.date_publication) })
      ] }),
      article.media_principal && /* @__PURE__ */ jsx("div", { className: "rounded-[18px] overflow-hidden mb-10", "data-reveal": true, "data-delay": "1", children: /* @__PURE__ */ jsx(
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
          "data-reveal": true,
          "data-delay": "2",
          className: "prose prose-lg max-w-none text-bleu-nuit/80 leading-relaxed",
          dangerouslySetInnerHTML: { __html: article.contenu }
        }
      ),
      hasMedias && /* @__PURE__ */ jsxs("section", { "data-reveal": true, "data-delay": "3", className: "mt-14 pt-10 border-t border-ligne space-y-10", children: [
        /* @__PURE__ */ jsx("h2", { className: "font-serif text-2xl text-bleu-nuit font-semibold", children: "Médias associés" }),
        galerie.length > 0 && /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "font-label text-xs uppercase tracking-widest text-gris mb-4", children: "Galerie" }),
          /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-3", children: galerie.map((m) => /* @__PURE__ */ jsx(GalerieItem, { m }, m.id)) })
        ] }),
        discours.length > 0 && /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "font-label text-xs uppercase tracking-widest text-gris mb-4", children: "Discours" }),
          /* @__PURE__ */ jsx("div", { className: "space-y-3", children: discours.map((m) => /* @__PURE__ */ jsx(DiscoursItem, { m }, m.id)) })
        ] }),
        citations.length > 0 && /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "font-label text-xs uppercase tracking-widest text-gris mb-4", children: "Citations" }),
          /* @__PURE__ */ jsx("div", { className: "space-y-4", children: citations.map((m) => /* @__PURE__ */ jsx(CitationItem, { m }, m.id)) })
        ] }),
        documents.length > 0 && /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "font-label text-xs uppercase tracking-widest text-gris mb-4", children: "Documents" }),
          /* @__PURE__ */ jsx("div", { className: "space-y-2", children: documents.map((m) => /* @__PURE__ */ jsx(DocumentItem, { m }, m.id)) })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-12 pt-8 border-t border-ligne", children: /* @__PURE__ */ jsx(Link, { href: "/actualites", className: "btn-outline", children: "← Retour aux actualités" }) })
    ] }) })
  ] });
}
function GalerieItem({ m }) {
  const [err, setErr] = useState(false);
  const url = m.url;
  const isVideo = url && (url.includes("youtube") || url.includes("youtu.be") || url.includes("vimeo"));
  const link = url || (m.chemin ? `/storage/${m.chemin}` : null);
  const inner = m.chemin && !err ? /* @__PURE__ */ jsx(
    "img",
    {
      src: `/storage/${m.chemin}`,
      alt: m.titre,
      onError: () => setErr(true),
      className: "w-full h-full object-cover"
    }
  ) : /* @__PURE__ */ jsxs("div", { className: "w-full h-full flex flex-col items-center justify-center gap-2 text-bleu/40", children: [
    /* @__PURE__ */ jsx(IcoCamera, {}),
    m.titre && /* @__PURE__ */ jsx("span", { className: "text-xs font-label text-center px-2 text-gris line-clamp-2", children: m.titre })
  ] });
  const wrapper = /* @__PURE__ */ jsxs("div", { className: "relative rounded-[12px] overflow-hidden aspect-square bg-azur-pale group", children: [
    inner,
    isVideo && /* @__PURE__ */ jsx("div", { className: "absolute inset-0 flex items-center justify-center bg-bleu-nuit/30 group-hover:bg-bleu-nuit/50 transition-colors", children: /* @__PURE__ */ jsx(IcoPlay, {}) }),
    m.titre && m.chemin && !err && /* @__PURE__ */ jsx(
      "div",
      {
        className: "absolute bottom-0 left-0 right-0 px-3 py-2 text-xs text-white font-label line-clamp-1",
        style: { background: "linear-gradient(to top,rgba(7,26,51,.7),transparent)" },
        children: m.titre
      }
    )
  ] });
  return link ? /* @__PURE__ */ jsx("a", { href: link, target: "_blank", rel: "noopener noreferrer", className: "block", children: wrapper }) : wrapper;
}
function DiscoursItem({ m }) {
  const link = m.url || (m.chemin ? `/storage/${m.chemin}` : null);
  return /* @__PURE__ */ jsxs(
    "a",
    {
      href: link || "#",
      target: link ? "_blank" : void 0,
      rel: "noopener noreferrer",
      className: "flex items-center gap-4 p-4 rounded-[12px] border border-ligne bg-white hover:border-bleu hover:shadow-sm transition-all group",
      children: [
        /* @__PURE__ */ jsx("div", { className: "shrink-0 w-10 h-10 rounded-full bg-azur-pale flex items-center justify-center text-bleu group-hover:bg-bleu group-hover:text-white transition-colors", children: /* @__PURE__ */ jsx(IcoMic, {}) }),
        /* @__PURE__ */ jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsx("p", { className: "font-serif text-bleu-nuit font-medium truncate", children: m.titre }),
          /* @__PURE__ */ jsx("p", { className: "text-xs text-gris font-label mt-0.5", children: m.url ? "Voir la vidéo" : m.chemin ? "Lire le document" : "Transcription à venir" })
        ] }),
        link && /* @__PURE__ */ jsx(IcoArrow, { className: "shrink-0 text-gris group-hover:text-bleu transition-colors" })
      ]
    }
  );
}
function CitationItem({ m }) {
  return /* @__PURE__ */ jsx("blockquote", { className: "relative pl-6 py-4 pr-4 bg-azur-pale rounded-r-[12px] border-l-4 border-or", children: /* @__PURE__ */ jsxs("p", { className: "font-serif text-lg text-bleu-nuit leading-relaxed italic", children: [
    "« ",
    m.titre,
    " »"
  ] }) });
}
function DocumentItem({ m }) {
  const link = m.url || (m.chemin ? `/storage/${m.chemin}` : null);
  const isPdf = m.chemin?.toLowerCase().endsWith(".pdf") || m.url?.toLowerCase().includes(".pdf");
  return /* @__PURE__ */ jsxs(
    "a",
    {
      href: link || "#",
      target: link ? "_blank" : void 0,
      rel: "noopener noreferrer",
      download: m.chemin ? m.titre : void 0,
      className: "flex items-center gap-3 p-4 rounded-[12px] border border-ligne bg-white hover:border-bleu hover:shadow-sm transition-all group",
      children: [
        /* @__PURE__ */ jsx("div", { className: "shrink-0 w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center", children: /* @__PURE__ */ jsx(IcoDoc, { isPdf }) }),
        /* @__PURE__ */ jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsx("p", { className: "font-label text-sm text-bleu-nuit font-medium truncate", children: m.titre }),
          /* @__PURE__ */ jsxs("p", { className: "text-xs text-gris mt-0.5", children: [
            isPdf ? "PDF" : "Document",
            " · ",
            m.chemin ? "Télécharger" : "Lien externe"
          ] })
        ] }),
        /* @__PURE__ */ jsx(IcoDownload, { className: "shrink-0 text-gris group-hover:text-bleu transition-colors" })
      ]
    }
  );
}
function IcoCamera() {
  return /* @__PURE__ */ jsxs("svg", { width: "32", height: "32", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", children: [
    /* @__PURE__ */ jsx("rect", { x: "3", y: "7", width: "18", height: "13", rx: "2" }),
    /* @__PURE__ */ jsx("path", { d: "M8 7l2-3h4l2 3" }),
    /* @__PURE__ */ jsx("circle", { cx: "12", cy: "13", r: "3.5" })
  ] });
}
function IcoPlay() {
  return /* @__PURE__ */ jsx("div", { style: { width: 44, height: 44, borderRadius: "50%", background: "rgba(255,255,255,.25)", display: "flex", alignItems: "center", justifyContent: "center" }, children: /* @__PURE__ */ jsx("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "white", children: /* @__PURE__ */ jsx("path", { d: "M8 5v14l11-7Z" }) }) });
}
function IcoMic() {
  return /* @__PURE__ */ jsxs("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
    /* @__PURE__ */ jsx("rect", { x: "9", y: "2", width: "6", height: "11", rx: "3" }),
    /* @__PURE__ */ jsx("path", { d: "M5 10a7 7 0 0 0 14 0M12 19v3M8 22h8" })
  ] });
}
function IcoArrow({ className }) {
  return /* @__PURE__ */ jsx("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", className, children: /* @__PURE__ */ jsx("path", { d: "M5 12h14M12 5l7 7-7 7" }) });
}
function IcoDoc({ isPdf }) {
  return /* @__PURE__ */ jsxs("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: isPdf ? "#dc2626" : "#2E8FD6", strokeWidth: "2", children: [
    /* @__PURE__ */ jsx("path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }),
    /* @__PURE__ */ jsx("polyline", { points: "14 2 14 8 20 8" })
  ] });
}
function IcoDownload({ className }) {
  return /* @__PURE__ */ jsx("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", className, children: /* @__PURE__ */ jsx("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" }) });
}
function formatDate(date) {
  if (!date) return "";
  return new Date(date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}
export {
  Article as default
};
