import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { P as PublicLayout, S as SeoHead } from "./PublicLayout-CQb5nNo3.js";
import "@inertiajs/react";
import "react";
import "framer-motion";
function Agenda({ evenements }) {
  const now = /* @__PURE__ */ new Date();
  const avenir = (evenements || []).filter((e) => new Date(e.date) >= now);
  const passes = (evenements || []).filter((e) => new Date(e.date) < now);
  return /* @__PURE__ */ jsxs(PublicLayout, { children: [
    /* @__PURE__ */ jsx(
      SeoHead,
      {
        title: "Agenda — Ngazidja",
        description: "Agenda officiel du Gouvernorat de l'Île Autonome de Ngazidja : événements, cérémonies, réunions publiques."
      }
    ),
    /* @__PURE__ */ jsx("section", { className: "bg-gradient-to-br from-bleu-nuit to-bleu-ng text-white py-16", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "Agenda" }),
      /* @__PURE__ */ jsx("h1", { className: "font-serif text-4xl sm:text-5xl font-semibold mt-1", children: "Agenda officiel" })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "py-12", children: /* @__PURE__ */ jsx("div", { className: "wrap max-w-3xl", children: (evenements || []).length === 0 ? /* @__PURE__ */ jsx("p", { className: "text-center text-gris py-16", children: "Aucun événement publié." }) : /* @__PURE__ */ jsxs(Fragment, { children: [
      avenir.length > 0 && /* @__PURE__ */ jsxs("div", { className: "mb-12", children: [
        /* @__PURE__ */ jsx("h2", { className: "eyebrow mb-6", children: "Prochains événements" }),
        /* @__PURE__ */ jsx("div", { className: "space-y-4", children: avenir.map((e) => /* @__PURE__ */ jsx(EvenementCard, { evenement: e, upcoming: true }, e.id)) })
      ] }),
      passes.length > 0 && /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h2", { className: "eyebrow mb-6 text-gris", children: "Événements passés" }),
        /* @__PURE__ */ jsx("div", { className: "space-y-4 opacity-60", children: passes.reverse().map((e) => /* @__PURE__ */ jsx(EvenementCard, { evenement: e }, e.id)) })
      ] })
    ] }) }) })
  ] });
}
function EvenementCard({ evenement: e, upcoming }) {
  const d = new Date(e.date);
  return /* @__PURE__ */ jsxs("div", { className: `rounded-[18px] border p-5 flex gap-5 items-start transition-shadow ${upcoming ? "border-ligne bg-white hover:shadow-md" : "border-ligne/50 bg-white/50"}`, children: [
    /* @__PURE__ */ jsxs("div", { className: `text-center flex-shrink-0 w-14 h-14 rounded-[12px] flex flex-col items-center justify-center ${upcoming ? "bg-bleu-ng text-white" : "bg-gris-clair text-gris"}`, children: [
      /* @__PURE__ */ jsx("span", { className: "font-serif text-xl font-bold leading-none", children: d.getDate() }),
      /* @__PURE__ */ jsx("span", { className: "font-label text-[0.6rem] uppercase tracking-wider mt-0.5", children: d.toLocaleDateString("fr-FR", { month: "short" }) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex-1 min-w-0", children: [
      /* @__PURE__ */ jsx("p", { className: "font-serif text-[1rem] font-semibold text-bleu-nuit leading-tight", children: e.titre }),
      /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-3 mt-2 text-sm text-gris", children: [
        e.lieu && /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsxs("svg", { className: "w-3.5 h-3.5", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
            /* @__PURE__ */ jsx("path", { d: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" }),
            /* @__PURE__ */ jsx("circle", { cx: "12", cy: "10", r: "3" })
          ] }),
          e.lieu
        ] }),
        /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsxs("svg", { className: "w-3.5 h-3.5", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
            /* @__PURE__ */ jsx("circle", { cx: "12", cy: "12", r: "10" }),
            /* @__PURE__ */ jsx("polyline", { points: "12 6 12 12 16 14" })
          ] }),
          d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })
        ] })
      ] }),
      e.description && /* @__PURE__ */ jsx("p", { className: "text-sm text-gris mt-2 line-clamp-2", children: e.description })
    ] })
  ] });
}
export {
  Agenda as default
};
