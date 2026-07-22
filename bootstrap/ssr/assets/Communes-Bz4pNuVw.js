import { jsxs, jsx } from "react/jsx-runtime";
import { P as PublicLayout, S as SeoHead } from "./PublicLayout-CQb5nNo3.js";
import { useState } from "react";
import { C as CarteNgazidja, F as FicheCommune } from "./FicheCommune-B-gy6HYq.js";
import "@inertiajs/react";
import "framer-motion";
function Communes({ communes, prefectures }) {
  const [selected, setSelected] = useState(null);
  return /* @__PURE__ */ jsxs(PublicLayout, { children: [
    /* @__PURE__ */ jsx(
      SeoHead,
      {
        title: "Les Communes de Ngazidja",
        description: "Carte interactive des 28 communes de l'île autonome de Ngazidja, organisées par préfecture."
      }
    ),
    /* @__PURE__ */ jsx("section", { className: "bg-gradient-to-br from-bleu-nuit to-bleu-ng text-white py-16", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "Territoire" }),
      /* @__PURE__ */ jsxs("h1", { className: "font-serif text-4xl sm:text-5xl font-semibold mt-1", children: [
        "Les Communes",
        /* @__PURE__ */ jsx("br", {}),
        "de Ngazidja"
      ] }),
      /* @__PURE__ */ jsxs("p", { className: "text-[#d4e3f4] mt-4 max-w-xl", children: [
        communes.length,
        " communes réparties dans ",
        prefectures.length,
        " préfectures. Cliquez sur une commune pour consulter sa fiche."
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "py-16", children: /* @__PURE__ */ jsx("div", { className: "wrap", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-10", children: [
      /* @__PURE__ */ jsx("div", { className: "lg:col-span-2", children: /* @__PURE__ */ jsx(CarteNgazidja, { communes, prefectures, onSelect: setSelected }) }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h2", { className: "eyebrow", children: "Préfectures" }),
          /* @__PURE__ */ jsx("ul", { className: "space-y-2", children: (prefectures || []).map((p) => /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-3 text-sm", children: [
            /* @__PURE__ */ jsx("span", { className: "w-3.5 h-3.5 rounded-sm flex-shrink-0", style: { background: p.couleur } }),
            /* @__PURE__ */ jsx("span", { className: "text-bleu-nuit", children: p.nom })
          ] }, p.id || p.nom)) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "border-t border-ligne pt-5", children: [
          /* @__PURE__ */ jsx("h2", { className: "eyebrow mb-3", children: "Toutes les communes" }),
          /* @__PURE__ */ jsx("div", { className: "space-y-1 max-h-80 overflow-y-auto pr-1", children: (communes || []).sort((a, b) => a.nom.localeCompare(b.nom)).map((c) => /* @__PURE__ */ jsxs(
            "button",
            {
              onClick: () => setSelected(c),
              className: "w-full text-left text-sm py-1.5 px-2 rounded-[8px] hover:bg-azur-pale hover:text-bleu transition-colors flex items-center gap-2 group",
              children: [
                /* @__PURE__ */ jsx("span", { className: "w-2.5 h-2.5 rounded-sm flex-shrink-0", style: { background: c.couleur } }),
                /* @__PURE__ */ jsx("span", { className: "text-bleu-nuit group-hover:text-bleu", children: c.nom })
              ]
            },
            c.slug
          )) })
        ] })
      ] })
    ] }) }) }),
    selected && /* @__PURE__ */ jsx(FicheCommune, { commune: selected, onClose: () => setSelected(null) })
  ] });
}
export {
  Communes as default
};
