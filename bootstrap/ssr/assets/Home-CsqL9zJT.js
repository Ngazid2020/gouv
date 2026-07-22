import { jsxs, jsx } from "react/jsx-runtime";
import "@inertiajs/react";
import { useState } from "react";
import { P as PublicLayout, S as SeoHead } from "./PublicLayout-CQb5nNo3.js";
import { C as CarteNgazidja, F as FicheCommune } from "./FicheCommune-B-gy6HYq.js";
import "framer-motion";
function Home({ citation, gouverneur_nom, gouverneur_titre, gouverneur_portrait, gouverneur_photo, communes, prefectures, actualites, evenements }) {
  const [ficheCommune, setFicheCommune] = useState(null);
  const [activePrefId, setActivePrefId] = useState(prefectures?.[3]?.id || prefectures?.[0]?.id || null);
  const activePref = prefectures?.find((p) => p.id === activePrefId) || prefectures?.[0];
  const communesDePref = communes?.filter((c) => c.prefecture === activePref?.nom) || [];
  return /* @__PURE__ */ jsxs(PublicLayout, { children: [
    /* @__PURE__ */ jsx(
      SeoHead,
      {
        title: "Gouvernorat de l'Île Autonome de Ngazidja",
        description: "Portail institutionnel du Gouvernorat de Ngazidja. Communes, actualités, cabinet et agenda de l'île autonome de Grande Comore."
      }
    ),
    /* @__PURE__ */ jsx("section", { style: { background: "linear-gradient(180deg, #fff, #f3f8fd)" }, children: /* @__PURE__ */ jsxs("div", { className: "wrap py-20", children: [
      /* @__PURE__ */ jsxs("div", { className: "mb-10", children: [
        /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "Carte interactive" }),
        /* @__PURE__ */ jsx("h2", { className: "font-serif text-bleu-ng", style: { fontSize: "clamp(1.8rem, 4vw, 2.7rem)", marginBottom: ".4rem" }, children: "L'île, ses préfectures et ses communes" }),
        /* @__PURE__ */ jsx("p", { className: "text-gris", style: { fontSize: "1.04rem" }, children: "Cliquez sur une préfecture pour afficher ses communes, puis ouvrez la fiche d'une commune." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "carte-grid", children: [
        /* @__PURE__ */ jsxs("div", { style: { background: "linear-gradient(180deg, #0a3a6e 0%, #06203f 100%)", borderRadius: "24px", padding: "18px", position: "relative", overflow: "hidden", boxShadow: "0 18px 50px -22px rgba(7,26,51,.35)" }, children: [
          /* @__PURE__ */ jsx("span", { className: "absolute font-label uppercase tracking-wider", style: { top: "16px", left: "18px", color: "#bcd4ef", fontSize: ".68rem", letterSpacing: ".1em", zIndex: 3 }, children: "Karthala 2 361 m · 8 préfectures" }),
          /* @__PURE__ */ jsx(
            CarteNgazidja,
            {
              communes,
              prefectures,
              onSelect: setFicheCommune,
              onHoverPref: (id) => id && setActivePrefId(id)
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-3 mb-4 flex-wrap", children: [
            /* @__PURE__ */ jsx("h3", { className: "font-serif text-bleu-ng", style: { fontSize: "1.5rem" }, children: activePref ? `Préfecture de ${activePref.nom}` : "Sélectionnez une préfecture" }),
            activePref && /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-2 font-label uppercase tracking-wider text-white text-[.74rem] px-3 py-1.5 rounded-full", style: { background: "#14609E" }, children: [
              /* @__PURE__ */ jsx("i", { className: "block w-2.5 h-2.5 rounded-full", style: { background: "#E3C878" } }),
              "Chef-lieu : ",
              activePref.chef_lieu || activePref.nom.split("–")[0]
            ] })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-1.5 mb-4", children: (prefectures || []).map((p) => /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => setActivePrefId(p.id),
              className: "font-label text-[.68rem] uppercase tracking-wider px-2.5 py-1 rounded-full transition-colors",
              style: activePrefId === p.id ? { background: p.couleur, color: "#fff" } : { background: "#E8F1FA", color: "#5B6B7E" },
              children: p.nom.split("–")[0].trim()
            },
            p.id
          )) }),
          /* @__PURE__ */ jsx("div", { className: "commune-blocs", children: communesDePref.length > 0 ? communesDePref.map((c) => /* @__PURE__ */ jsxs(
            "button",
            {
              onClick: () => setFicheCommune(c),
              className: "text-left relative overflow-hidden transition-all hover:-translate-y-0.5",
              style: { background: "#fff", border: "1px solid #E2E9F1", borderRadius: "12px", padding: "14px", cursor: "pointer" },
              onMouseEnter: (e) => {
                e.currentTarget.style.borderColor = "#2E8FD6";
                e.currentTarget.style.boxShadow = "0 8px 24px -12px rgba(7,26,51,.28)";
              },
              onMouseLeave: (e) => {
                e.currentTarget.style.borderColor = "#E2E9F1";
                e.currentTarget.style.boxShadow = "none";
              },
              children: [
                /* @__PURE__ */ jsx("div", { className: "absolute left-0 top-0 bottom-0 w-1 rounded-l-[12px]", style: { background: activePref?.couleur || "#2E8FD6" } }),
                /* @__PURE__ */ jsx("p", { className: "font-serif font-semibold text-bleu-ng pl-2", style: { fontSize: "1.02rem", marginBottom: "2px" }, children: c.nom }),
                /* @__PURE__ */ jsx("p", { className: "text-gris pl-2", style: { fontSize: ".78rem" }, children: "Voir la fiche" })
              ]
            },
            c.slug
          )) : /* @__PURE__ */ jsx("p", { className: "col-span-2 text-gris text-sm p-4", children: "Sélectionnez une préfecture sur la carte." }) }),
          /* @__PURE__ */ jsx("p", { className: "text-gris mt-4", style: { fontSize: ".82rem" }, children: "Survolez la carte ou choisissez une préfecture. Chaque commune dispose de sa propre fiche." })
        ] })
      ] })
    ] }) }),
    ficheCommune && /* @__PURE__ */ jsx(FicheCommune, { commune: ficheCommune, onClose: () => setFicheCommune(null) })
  ] });
}
export {
  Home as default
};
