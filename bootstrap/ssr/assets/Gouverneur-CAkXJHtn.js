import { jsxs, jsx } from "react/jsx-runtime";
import { P as PublicLayout, S as SeoHead } from "./PublicLayout-CQb5nNo3.js";
import "@inertiajs/react";
import "react";
import "framer-motion";
function Gouverneur({ biographie, vision, citation, photo }) {
  return /* @__PURE__ */ jsxs(PublicLayout, { children: [
    /* @__PURE__ */ jsx(
      SeoHead,
      {
        title: "Le Gouverneur — Ngazidja",
        description: "Biographie, vision et missions du Gouverneur de l'Île Autonome de Ngazidja."
      }
    ),
    /* @__PURE__ */ jsx("section", { className: "bg-gradient-to-br from-bleu-nuit to-bleu-ng text-white py-16", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "Gouverneur" }),
      /* @__PURE__ */ jsxs("h1", { className: "font-serif text-4xl sm:text-5xl font-semibold mt-1", children: [
        "Le Gouverneur",
        /* @__PURE__ */ jsx("br", {}),
        "de Ngazidja"
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "py-16", children: /* @__PURE__ */ jsx("div", { className: "wrap", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-12", children: [
      /* @__PURE__ */ jsx("div", { className: "lg:col-span-1", children: /* @__PURE__ */ jsx("div", { className: "rounded-[18px] aspect-[3/4] max-w-xs mx-auto lg:mx-0 overflow-hidden relative", style: { background: "linear-gradient(160deg, #0d4a86, #0a3360)" }, children: photo ? /* @__PURE__ */ jsx("img", { src: `/storage/${photo}`, alt: "Gouverneur de Ngazidja", className: "absolute inset-0 w-full h-full object-cover object-top" }) : /* @__PURE__ */ jsx("div", { className: "absolute inset-0 flex items-center justify-center bg-azur-pale", children: /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsx("div", { className: "w-20 h-20 rounded-full bg-bleu-ng/20 flex items-center justify-center mx-auto mb-3", children: /* @__PURE__ */ jsx("span", { className: "font-serif text-3xl text-bleu-ng font-bold", children: "IM" }) }),
        /* @__PURE__ */ jsx("p", { className: "font-label text-xs uppercase tracking-wider text-gris", children: "Gouverneur" }),
        /* @__PURE__ */ jsx("p", { className: "font-serif text-sm text-bleu-nuit mt-1 font-semibold", children: "Île Autonome de Ngazidja" })
      ] }) }) }) }),
      /* @__PURE__ */ jsxs("div", { className: "lg:col-span-2 space-y-8", children: [
        citation && /* @__PURE__ */ jsxs("blockquote", { className: "border-l-4 border-or pl-6 py-2", children: [
          /* @__PURE__ */ jsxs("p", { className: "font-serif text-xl italic text-bleu-nuit leading-relaxed", children: [
            '"',
            citation,
            '"'
          ] }),
          /* @__PURE__ */ jsx("footer", { className: "font-label text-xs uppercase tracking-wider text-or mt-3 font-semibold", children: "Le Gouverneur" })
        ] }),
        biographie && /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h2", { className: "eyebrow", children: "Biographie" }),
          /* @__PURE__ */ jsx(
            "div",
            {
              className: "prose prose-sm max-w-none text-bleu-nuit/80 leading-relaxed",
              dangerouslySetInnerHTML: { __html: biographie }
            }
          )
        ] }),
        vision && /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h2", { className: "eyebrow", children: "Vision et missions" }),
          /* @__PURE__ */ jsx(
            "div",
            {
              className: "prose prose-sm max-w-none text-bleu-nuit/80 leading-relaxed",
              dangerouslySetInnerHTML: { __html: vision }
            }
          )
        ] }),
        !biographie && !vision && /* @__PURE__ */ jsx("div", { className: "bg-azur-pale rounded-[18px] p-8 text-center", children: /* @__PURE__ */ jsx("p", { className: "text-gris", children: "Les informations biographiques seront publiées prochainement." }) })
      ] })
    ] }) }) })
  ] });
}
export {
  Gouverneur as default
};
