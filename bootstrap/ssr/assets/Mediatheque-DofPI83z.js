import { jsxs, jsx } from "react/jsx-runtime";
import { P as PublicLayout, S as SeoHead } from "./PublicLayout-CQb5nNo3.js";
import { useState } from "react";
import "@inertiajs/react";
import "framer-motion";
const ICO_PLAY = /* @__PURE__ */ jsxs("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "currentColor", children: [
  /* @__PURE__ */ jsx("circle", { cx: "12", cy: "12", r: "11", opacity: ".25" }),
  /* @__PURE__ */ jsx("path", { d: "M10 8l6 4-6 4Z" })
] });
const ICO_CAM = /* @__PURE__ */ jsxs("svg", { width: "40", height: "40", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", style: { color: "rgba(255,255,255,.75)" }, children: [
  /* @__PURE__ */ jsx("rect", { x: "3", y: "7", width: "18", height: "13", rx: "2" }),
  /* @__PURE__ */ jsx("path", { d: "M8 7l2-3h4l2 3" }),
  /* @__PURE__ */ jsx("circle", { cx: "12", cy: "13", r: "3.5" })
] });
const ICO_PLAY_BIG = /* @__PURE__ */ jsx("div", { style: { width: "48px", height: "48px", borderRadius: "50%", background: "rgba(255,255,255,.2)", display: "flex", alignItems: "center", justifyContent: "center" }, children: /* @__PURE__ */ jsx("svg", { width: "22", height: "22", viewBox: "0 0 24 24", fill: "white", children: /* @__PURE__ */ jsx("path", { d: "M8 5v14l11-7Z" }) }) });
const ICO_DOC = /* @__PURE__ */ jsxs("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
  /* @__PURE__ */ jsx("path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }),
  /* @__PURE__ */ jsx("polyline", { points: "14 2 14 8 20 8" })
] });
const TABS = [
  { key: "discours", label: "Discours" },
  { key: "citation", label: "Citations" },
  { key: "galerie", label: "Galerie" },
  { key: "document", label: "Documents" }
];
const GRAD_VARIANTS = [
  "linear-gradient(135deg,#0c4a86,#0a2f59)",
  "linear-gradient(135deg,#1d6e8c,#0a3a5a)",
  "linear-gradient(135deg,#1f7a5c,#0c4a40)"
];
function MediathequeTabs({ medias }) {
  const [actif, setActif] = useState("discours");
  const items = medias?.[actif] || [];
  return /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsx("style", { children: `
                @keyframes mediafade {
                    from { opacity: 0; transform: translateY(10px); }
                    to   { opacity: 1; transform: none; }
                }
            ` }),
    /* @__PURE__ */ jsx("div", { className: "tabs-bar", style: { display: "flex", gap: "6px", borderBottom: "1px solid #E2E9F1", marginBottom: "30px" }, children: TABS.map((t) => {
      const count = (medias?.[t.key] || []).length;
      const on = actif === t.key;
      return /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: () => setActif(t.key),
          style: {
            fontFamily: "Archivo, sans-serif",
            fontSize: ".8rem",
            letterSpacing: ".04em",
            textTransform: "uppercase",
            padding: ".7rem 1rem",
            color: on ? "#08457E" : "#5B6B7E",
            borderBottom: on ? "2.5px solid #C8A24A" : "2.5px solid transparent",
            marginBottom: "-1px",
            fontWeight: 600,
            background: "none",
            border: "none",
            borderBottomStyle: "solid",
            borderBottomWidth: "2.5px",
            borderBottomColor: on ? "#C8A24A" : "transparent",
            cursor: "pointer",
            transition: "color .2s, border-color .2s",
            whiteSpace: "nowrap"
          },
          children: [
            t.label,
            count > 0 && /* @__PURE__ */ jsxs("span", { style: { marginLeft: "6px", fontSize: ".7rem", opacity: 0.6 }, children: [
              "(",
              count,
              ")"
            ] })
          ]
        },
        t.key
      );
    }) }),
    /* @__PURE__ */ jsxs("div", { style: { animation: "mediafade .4s" }, children: [
      actif === "discours" && /* @__PURE__ */ jsx(DiscoursPane, { items }),
      actif === "citation" && /* @__PURE__ */ jsx(CitationsPane, { items }),
      actif === "galerie" && /* @__PURE__ */ jsx(GaleriePane, { items }),
      actif === "document" && /* @__PURE__ */ jsx(DocumentsPane, { items })
    ] }, actif)
  ] });
}
function DiscoursPane({ items }) {
  if (!items.length) return /* @__PURE__ */ jsx(Vide, {});
  return /* @__PURE__ */ jsx("div", { style: { display: "grid", gap: "14px" }, children: items.map((m) => /* @__PURE__ */ jsx(DiscoursCard, { media: m }, m.id)) });
}
function DiscoursCard({ media: m }) {
  const date = m.created_at ? new Date(m.created_at) : null;
  const jour = date ? String(date.getDate()).padStart(2, "0") : "—";
  const mois = date ? date.toLocaleDateString("fr-FR", { month: "short" }).toUpperCase() : "";
  const handleClick = () => {
    const url = m.url || (m.chemin ? `/storage/${m.chemin}` : null);
    if (url) window.open(url, "_blank", "noopener,noreferrer");
  };
  return /* @__PURE__ */ jsxs(
    "div",
    {
      onClick: handleClick,
      className: "discours-card",
      style: {
        display: "grid",
        gridTemplateColumns: "auto 1fr auto",
        gap: "18px",
        alignItems: "center",
        background: "#fff",
        border: "1px solid #E2E9F1",
        borderRadius: "12px",
        padding: "16px 18px",
        cursor: "pointer",
        transition: "border-color .2s, box-shadow .2s"
      },
      onMouseEnter: (e) => {
        e.currentTarget.style.borderColor = "#2E8FD6";
        e.currentTarget.style.boxShadow = "0 8px 24px -12px rgba(7,26,51,.28)";
      },
      onMouseLeave: (e) => {
        e.currentTarget.style.borderColor = "#E2E9F1";
        e.currentTarget.style.boxShadow = "none";
      },
      children: [
        /* @__PURE__ */ jsxs("div", { style: { textAlign: "center", lineHeight: 1, minWidth: "48px" }, children: [
          /* @__PURE__ */ jsx("b", { style: { fontFamily: "Fraunces, serif", fontSize: "1.5rem", display: "block", fontWeight: 600, color: "#08457E" }, children: jour }),
          /* @__PURE__ */ jsx("small", { style: { fontFamily: "Archivo, sans-serif", fontSize: ".6rem", textTransform: "uppercase", letterSpacing: ".08em", color: "#5B6B7E" }, children: mois })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h4", { style: { fontFamily: "Fraunces, serif", fontSize: "1.08rem", color: "#08457E", marginBottom: "3px" }, children: m.titre }),
          /* @__PURE__ */ jsxs("p", { style: { fontSize: ".82rem", color: "#5B6B7E", margin: 0 }, children: [
            "Discours officiel · ",
            m.url ? "format vidéo disponible" : "transcription à intégrer"
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "discours-lire", style: {
          display: "flex",
          alignItems: "center",
          gap: "5px",
          fontFamily: "Archivo, sans-serif",
          fontSize: ".66rem",
          letterSpacing: ".06em",
          textTransform: "uppercase",
          color: "#2E8FD6",
          whiteSpace: "nowrap"
        }, children: [
          ICO_PLAY,
          " Lire"
        ] })
      ]
    }
  );
}
function CitationsPane({ items }) {
  if (!items.length) return /* @__PURE__ */ jsx(Vide, {});
  return /* @__PURE__ */ jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "18px" }, children: items.map((m) => /* @__PURE__ */ jsx(QuoteCard, { media: m }, m.id)) });
}
function QuoteCard({ media: m }) {
  return /* @__PURE__ */ jsxs("div", { style: {
    background: "linear-gradient(150deg,#0b3d74,#082a52)",
    color: "#fff",
    borderRadius: "18px",
    padding: "26px",
    position: "relative",
    overflow: "hidden"
  }, children: [
    /* @__PURE__ */ jsx("span", { style: {
      fontFamily: "Fraunces, serif",
      fontSize: "3.4rem",
      color: "rgba(227,200,120,.4)",
      position: "absolute",
      top: "8px",
      right: "18px",
      lineHeight: 1
    }, children: '"' }),
    /* @__PURE__ */ jsx("p", { style: {
      fontFamily: "Fraunces, serif",
      fontStyle: "italic",
      fontSize: "1.12rem",
      fontWeight: 500,
      position: "relative",
      zIndex: 1,
      margin: 0
    }, children: m.titre }),
    /* @__PURE__ */ jsx("small", { style: {
      display: "block",
      marginTop: "14px",
      fontFamily: "Archivo, sans-serif",
      fontSize: ".64rem",
      letterSpacing: ".08em",
      textTransform: "uppercase",
      color: "#9fc0e0"
    }, children: "Médiathèque · Citation officielle" })
  ] });
}
function GaleriePane({ items }) {
  if (!items.length) return /* @__PURE__ */ jsx(Vide, {});
  return /* @__PURE__ */ jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "12px" }, children: items.map((m, i) => /* @__PURE__ */ jsx(GalerieCard, { media: m, index: i }, m.id)) });
}
function GalerieCard({ media: m, index }) {
  const [expanded, setExpanded] = useState(false);
  const embedUrl = getEmbedUrl(m.url);
  const isVideo = !!m.url;
  const bg = GRAD_VARIANTS[index % 3];
  if (expanded && embedUrl) {
    return /* @__PURE__ */ jsx(
      "div",
      {
        style: {
          gridColumn: "span 2",
          gridRow: "span 2",
          aspectRatio: "4/3",
          borderRadius: "12px",
          overflow: "hidden",
          cursor: "pointer"
        },
        onClick: () => setExpanded(false),
        children: /* @__PURE__ */ jsx(
          "iframe",
          {
            src: embedUrl,
            title: m.titre,
            style: { width: "100%", height: "100%", border: "none" },
            allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
            allowFullScreen: true,
            loading: "lazy"
          }
        )
      }
    );
  }
  return /* @__PURE__ */ jsxs(
    "div",
    {
      onClick: () => {
        if (embedUrl) setExpanded(true);
        else if (m.url) window.open(m.url, "_blank", "noopener,noreferrer");
      },
      style: {
        aspectRatio: "1/1",
        borderRadius: "12px",
        overflow: "hidden",
        background: bg,
        position: "relative",
        cursor: "pointer",
        transition: "transform .2s"
      },
      onMouseEnter: (e) => {
        e.currentTarget.style.transform = "scale(1.02)";
      },
      onMouseLeave: (e) => {
        e.currentTarget.style.transform = "scale(1)";
      },
      children: [
        m.chemin ? /* @__PURE__ */ jsx(
          "img",
          {
            src: `/storage/${m.chemin}`,
            alt: m.titre || "",
            loading: "lazy",
            decoding: "async",
            style: { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }
          }
        ) : /* @__PURE__ */ jsx("div", { style: { position: "absolute", inset: 0, display: "grid", placeItems: "center" }, children: isVideo ? ICO_PLAY_BIG : ICO_CAM }),
        /* @__PURE__ */ jsx("span", { style: {
          position: "absolute",
          bottom: "10px",
          left: "12px",
          fontFamily: "Archivo, sans-serif",
          fontSize: ".6rem",
          letterSpacing: ".1em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,.8)",
          zIndex: 1
        }, children: m.titre || (isVideo ? "Vidéo" : "Photo à intégrer") }),
        /* @__PURE__ */ jsx("div", { style: {
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(rgba(255,255,255,.08) 1px,transparent 1px)",
          backgroundSize: "14px 14px",
          opacity: 0.5,
          pointerEvents: "none"
        } })
      ]
    }
  );
}
function DocumentsPane({ items }) {
  if (!items.length) return /* @__PURE__ */ jsx(Vide, {});
  return /* @__PURE__ */ jsx("div", { style: { display: "grid", gap: "10px" }, children: items.map((m) => /* @__PURE__ */ jsx(DocCard, { media: m }, m.id)) });
}
function DocCard({ media: m }) {
  const href = m.chemin ? `/storage/${m.chemin}` : m.url || "#";
  const ext = m.chemin ? m.chemin.split(".").pop()?.toUpperCase() : "LIEN";
  return /* @__PURE__ */ jsxs(
    "a",
    {
      href,
      target: "_blank",
      rel: "noopener noreferrer",
      style: {
        display: "flex",
        alignItems: "center",
        gap: "14px",
        background: "#fff",
        border: "1px solid #E2E9F1",
        borderRadius: "12px",
        padding: "14px 16px",
        textDecoration: "none",
        transition: "border-color .2s, box-shadow .2s"
      },
      onMouseEnter: (e) => {
        e.currentTarget.style.borderColor = "#2E8FD6";
        e.currentTarget.style.boxShadow = "0 8px 24px -12px rgba(7,26,51,.28)";
      },
      onMouseLeave: (e) => {
        e.currentTarget.style.borderColor = "#E2E9F1";
        e.currentTarget.style.boxShadow = "none";
      },
      children: [
        /* @__PURE__ */ jsx("div", { style: {
          width: "40px",
          height: "40px",
          borderRadius: "9px",
          background: "#E8F1FA",
          display: "grid",
          placeItems: "center",
          color: "#14609E",
          flexShrink: 0
        }, children: ICO_DOC }),
        /* @__PURE__ */ jsxs("div", { style: { flex: 1, minWidth: 0 }, children: [
          /* @__PURE__ */ jsx("b", { style: { color: "#08457E", fontSize: ".95rem", fontFamily: "Fraunces, serif" }, children: m.titre }),
          /* @__PURE__ */ jsx("br", {}),
          /* @__PURE__ */ jsxs("small", { style: { color: "#5B6B7E", fontSize: ".74rem", fontFamily: "Archivo, sans-serif" }, children: [
            ext,
            " · document de démonstration"
          ] })
        ] })
      ]
    }
  );
}
function Vide() {
  return /* @__PURE__ */ jsxs("div", { style: { padding: "56px 0", textAlign: "center", color: "#5B6B7E" }, children: [
    /* @__PURE__ */ jsxs("svg", { style: { width: "40px", height: "40px", margin: "0 auto 12px", display: "block", opacity: 0.35 }, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", children: [
      /* @__PURE__ */ jsx("rect", { x: "3", y: "3", width: "18", height: "18", rx: "3" }),
      /* @__PURE__ */ jsx("path", { d: "M3 9l4-4 4 4 4-4 4 4" })
    ] }),
    /* @__PURE__ */ jsx("p", { style: { fontSize: ".9rem" }, children: "Aucun contenu publié pour le moment." })
  ] });
}
function getEmbedUrl(url) {
  if (!url) return null;
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0`;
  const vi = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vi) return `https://player.vimeo.com/video/${vi[1]}?autoplay=1`;
  return null;
}
function Mediatheque({ medias }) {
  return /* @__PURE__ */ jsxs(PublicLayout, { children: [
    /* @__PURE__ */ jsx(
      SeoHead,
      {
        title: "Médiathèque — Ngazidja",
        description: "L'espace mémoire du Gouverneur : discours longs et courts, citations marquantes, galerie et documents officiels."
      }
    ),
    /* @__PURE__ */ jsx("section", { className: "bg-gradient-to-br from-bleu-nuit to-bleu-ng text-white py-16", children: /* @__PURE__ */ jsxs("div", { className: "wrap", style: { maxWidth: "680px" }, children: [
      /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "Médiathèque" }),
      /* @__PURE__ */ jsx("h1", { className: "font-serif text-4xl sm:text-5xl font-semibold mt-1", children: "Discours, citations & mémoire" }),
      /* @__PURE__ */ jsx("p", { className: "mt-3", style: { color: "#d4e3f4", fontSize: "1.04rem" }, children: "L'espace mémoire du Gouverneur : discours longs et courts, citations marquantes, galerie et documents officiels." })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "py-12", children: /* @__PURE__ */ jsx("div", { className: "wrap", children: /* @__PURE__ */ jsx(MediathequeTabs, { medias: medias || {} }) }) })
  ] });
}
export {
  Mediatheque as default
};
