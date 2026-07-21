import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@inertiajs/react";
import { useState } from "react";
import { P as PublicLayout, S as SeoHead } from "./PublicLayout-CQb5nNo3.js";
import { C as CarteNgazidja, F as FicheCommune } from "./FicheCommune-B690sprp.js";
import "framer-motion";
const ICO_ARROW = /* @__PURE__ */ jsx("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.4", children: /* @__PURE__ */ jsx("path", { d: "M5 12h14M13 6l6 6-6 6" }) });
const ICO_PIN = /* @__PURE__ */ jsxs("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
  /* @__PURE__ */ jsx("path", { d: "M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11Z" }),
  /* @__PURE__ */ jsx("circle", { cx: "12", cy: "10", r: "2.5" })
] });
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
    /* @__PURE__ */ jsxs("section", { className: "relative overflow-hidden text-white", style: { background: "radial-gradient(120% 90% at 80% -10%, #16518f 0%, #08457E 45%, #072647 100%)", padding: 0 }, children: [
      /* @__PURE__ */ jsxs("svg", { className: "absolute inset-0 w-full h-full opacity-50 pointer-events-none", viewBox: "0 0 1200 600", preserveAspectRatio: "xMidYMid slice", "aria-hidden": "true", children: [
        [...Array(60)].map((_, i) => /* @__PURE__ */ jsx("circle", { cx: (i * 137.5 + 40) % 1200, cy: (i * 97.3 + 30) % 600, r: i % 3 === 0 ? 1.4 : 0.8, fill: "#fff", opacity: 0.2 + i % 5 * 0.1 }, i)),
        /* @__PURE__ */ jsx("path", { d: "M1050 90 a55 55 0 1 1 -22-44 a42 42 0 1 0 22 44Z", fill: "#ffffff", opacity: ".06" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "wrap relative z-10 hero-grid", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-2 mb-6", style: { background: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.22)", padding: ".38rem .9rem", borderRadius: "999px", fontSize: ".76rem", fontFamily: "Archivo, sans-serif", letterSpacing: ".12em", textTransform: "uppercase" }, children: [
            ICO_PIN,
            " Île Autonome de Ngazidja · Grande Comore"
          ] }),
          /* @__PURE__ */ jsxs("h1", { className: "font-serif", style: { fontSize: "clamp(2.3rem, 5.2vw, 4rem)", fontWeight: 600, letterSpacing: "-.02em", marginBottom: "1.1rem", lineHeight: 1.12 }, children: [
            "Le portail officiel du",
            " ",
            /* @__PURE__ */ jsx("em", { style: { fontStyle: "italic", color: "#E3C878" }, children: "Gouvernorat" }),
            " ",
            "de Ngazidja"
          ] }),
          /* @__PURE__ */ jsx("p", { style: { fontSize: "1.12rem", color: "#d4e3f4", maxWidth: "520px", marginBottom: "2rem" }, children: "Institution, proximité et modernité au service des huit préfectures et des vingt-huit communes de l'île. Une fenêtre numérique sur l'action publique." }),
          /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4", children: [
            /* @__PURE__ */ jsxs("div", { className: "sm:hidden overflow-hidden relative", style: { aspectRatio: "4/5", background: "linear-gradient(160deg, #0d4a86, #0a3360)", marginLeft: "-1rem", marginRight: "-1rem", width: "calc(100% + 2rem)" }, children: [
              gouverneur_portrait ? /* @__PURE__ */ jsx("img", { src: `/storage/${gouverneur_portrait}`, alt: "Portrait officiel du Gouverneur", style: { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain", objectPosition: "center" } }) : /* @__PURE__ */ jsx("div", { style: { position: "absolute", inset: 0, display: "grid", placeItems: "end center", paddingBottom: "10px" }, children: /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 120 160", width: "70", opacity: "0.2", children: [
                /* @__PURE__ */ jsx("ellipse", { cx: "60", cy: "45", rx: "32", ry: "35", fill: "#cfe0f2" }),
                /* @__PURE__ */ jsx("path", { d: "M5 160 Q5 100 60 100 Q115 100 115 160Z", fill: "#cfe0f2" })
              ] }) }),
              /* @__PURE__ */ jsx("span", { style: { position: "absolute", top: "8px", left: "26px", background: "rgba(7,26,51,.55)", color: "#cfe0f2", fontSize: ".58rem", fontFamily: "Archivo, sans-serif", letterSpacing: ".1em", textTransform: "uppercase", padding: "4px 10px", borderRadius: "0 0 8px 0", backdropFilter: "blur(4px)" }, children: "Portrait officiel" }),
              /* @__PURE__ */ jsxs("div", { style: { position: "absolute", bottom: 0, left: "10px", right: 0, padding: "10px 27px", background: "linear-gradient(to top, rgba(7,26,51,.9), transparent)" }, children: [
                /* @__PURE__ */ jsx("div", { className: "font-serif font-semibold text-white", style: { fontSize: "1rem", padding: "0 0 2px 0" }, children: gouverneur_nom || "Ibrahim Mze Mohamed" }),
                /* @__PURE__ */ jsx("div", { style: { fontSize: ".66rem", color: "#a9c6e3", fontFamily: "Archivo, sans-serif", textTransform: "uppercase", letterSpacing: ".06em", paddingBottom: "10px" }, children: gouverneur_titre || "Gouverneur de l'île de Ngazidja" })
              ] })
            ] }),
            /* @__PURE__ */ jsx(Link, { href: "/gouverneur", className: "inline-flex items-center justify-center gap-2 font-semibold text-[.92rem] px-5 py-3 rounded-full transition-all sm:order-2", style: { border: "1.5px solid rgba(255,255,255,.4)", color: "#fff", background: "transparent" }, children: "Le Gouverneur" }),
            /* @__PURE__ */ jsxs(Link, { href: "/communes", className: "inline-flex items-center justify-center gap-2 font-semibold text-[.92rem] px-5 py-3 rounded-full transition-all sm:order-1", style: { background: "linear-gradient(135deg, #C8A24A, #E3C878)", color: "#3a2c06", boxShadow: "0 10px 24px -12px rgba(200,162,74,.8)" }, children: [
              "Explorer les communes ",
              ICO_ARROW
            ] })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 sm:flex sm:flex-wrap mt-10 gap-px sm:gap-8", style: { background: "rgba(255,255,255,.07)", borderRadius: "16px", overflow: "hidden" }, children: [["8", "Préfectures"], ["28", "Communes"], ["~520 000", "Habitants"], ["1 148 km²", "Superficie"]].map(([n, l]) => /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center justify-center text-center sm:items-start sm:text-left sm:bg-transparent", style: { padding: "1.1rem .5rem", background: "rgba(255,255,255,.04)" }, children: [
            /* @__PURE__ */ jsx("span", { className: "font-serif block", style: { fontSize: "1.9rem", fontWeight: 600, lineHeight: 1.1 }, children: n }),
            /* @__PURE__ */ jsx("small", { className: "font-label uppercase tracking-wider text-[.66rem]", style: { color: "#9fc0e0" }, children: l })
          ] }, l)) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "hero-gov-card", style: { background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.16)", borderRadius: "24px", padding: "18px", backdropFilter: "blur(6px)", boxShadow: "0 30px 70px -30px rgba(0,0,0,.6)" }, children: [
          /* @__PURE__ */ jsxs("div", { style: { aspectRatio: "4/4.4", borderRadius: "16px", overflow: "hidden", background: "linear-gradient(160deg, #0d4a86, #0a3360)", position: "relative" }, children: [
            gouverneur_portrait ? /* @__PURE__ */ jsx("img", { src: `/storage/${gouverneur_portrait}`, alt: "Portrait officiel du Gouverneur", style: { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" } }) : /* @__PURE__ */ jsx("div", { style: { position: "absolute", inset: 0, display: "grid", placeItems: "end center", paddingBottom: "24px" }, children: /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 120 160", width: "90", opacity: "0.2", children: [
              /* @__PURE__ */ jsx("ellipse", { cx: "60", cy: "45", rx: "32", ry: "35", fill: "#cfe0f2" }),
              /* @__PURE__ */ jsx("path", { d: "M5 160 Q5 100 60 100 Q115 100 115 160Z", fill: "#cfe0f2" })
            ] }) }),
            /* @__PURE__ */ jsx("span", { style: { position: "absolute", top: "10px", left: "10px", background: "rgba(7,26,51,.55)", color: "#cfe0f2", fontSize: ".62rem", fontFamily: "Archivo, sans-serif", letterSpacing: ".1em", textTransform: "uppercase", padding: "3px 8px", borderRadius: "6px", backdropFilter: "blur(4px)", zIndex: 1 }, children: "Portrait officiel" })
          ] }),
          /* @__PURE__ */ jsxs("div", { style: { display: "flex", alignItems: "center", gap: "12px", marginTop: "14px", padding: "4px 6px" }, children: [
            /* @__PURE__ */ jsx("div", { style: { width: "44px", height: "44px", borderRadius: "12px", flexShrink: 0, display: "grid", placeItems: "center", background: "linear-gradient(135deg, #C8A24A, #E3C878)", color: "#3a2c06", fontFamily: "Fraunces, serif", fontWeight: 600, fontSize: "1rem" }, children: initiales(gouverneur_nom || "Ibrahim Mze Mohamed") }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("div", { className: "font-serif font-semibold text-white", style: { fontSize: "1.05rem" }, children: gouverneur_nom || "Ibrahim Mze Mohamed" }),
              /* @__PURE__ */ jsx("div", { className: "font-label uppercase tracking-wider", style: { fontSize: ".74rem", color: "#a9c6e3" }, children: gouverneur_titre || "Gouverneur de l'île de Ngazidja" })
            ] })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "py-12 sm:py-20", children: /* @__PURE__ */ jsxs("div", { className: "wrap gouv-grid", children: [
      /* @__PURE__ */ jsx("div", { className: "gouv-img", style: { aspectRatio: "5/4", borderRadius: "18px", overflow: "hidden", background: "linear-gradient(160deg, #0d4a86, #0a3360)", position: "relative" }, children: gouverneur_photo ? /* @__PURE__ */ jsx("img", { src: `/storage/${gouverneur_photo}`, alt: "Gouverneur de Ngazidja", style: { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" } }) : /* @__PURE__ */ jsx("div", { style: { position: "absolute", inset: 0, display: "grid", placeItems: "end center", paddingBottom: "20px" }, children: /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 120 160", width: "120", opacity: "0.2", children: [
        /* @__PURE__ */ jsx("ellipse", { cx: "60", cy: "45", rx: "32", ry: "35", fill: "#cfe0f2" }),
        /* @__PURE__ */ jsx("path", { d: "M5 160 Q5 100 60 100 Q115 100 115 160Z", fill: "#cfe0f2" })
      ] }) }) }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "Le mot du Gouverneur" }),
        /* @__PURE__ */ jsxs("blockquote", { className: "font-serif relative pl-8", style: { fontSize: "clamp(1.3rem, 2.6vw, 1.9rem)", color: "#08457E", fontWeight: 500, fontStyle: "italic", lineHeight: 1.4 }, children: [
          /* @__PURE__ */ jsx("span", { className: "absolute font-serif", style: { left: "-6px", top: "-14px", fontSize: "4rem", color: "#E3C878", lineHeight: 1 }, children: '"' }),
          citation || "Ngazidja avance lorsque ses communes avancent. Ce portail est notre engagement de transparence, de proximité et de modernité au service de chaque habitant de l'île."
        ] }),
        /* @__PURE__ */ jsxs("p", { className: "font-label mt-6", style: { letterSpacing: ".04em", color: "#5B6B7E", fontSize: ".86rem" }, children: [
          "— ",
          citation ? "Le Gouverneur" : "Texte d'illustration à valider · Cabinet du Gouverneur"
        ] }),
        /* @__PURE__ */ jsxs(Link, { href: "/gouverneur", className: "inline-flex items-center gap-2 font-semibold text-[.92rem] px-5 py-3 rounded-full mt-6 transition-all", style: { background: "#08457E", color: "#fff" }, children: [
          "Lire la vision du Gouverneur ",
          ICO_ARROW
        ] })
      ] })
    ] }) }),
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
    /* @__PURE__ */ jsx("section", { className: "py-12 sm:py-20", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-end justify-between mb-10 flex-wrap gap-4", style: { maxWidth: "none" }, children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "Municipalités" }),
          /* @__PURE__ */ jsx("h2", { className: "font-serif text-bleu-ng", style: { fontSize: "clamp(1.8rem, 4vw, 2.7rem)" }, children: "Les communes de Ngazidja" })
        ] }),
        /* @__PURE__ */ jsxs(Link, { href: "/communes", className: "inline-flex items-center gap-2 font-semibold text-[.92rem] px-5 py-3 rounded-full transition-all border border-gris-clair text-bleu-ng hover:border-azur hover:text-azur", children: [
          "Voir les 28 communes ",
          ICO_ARROW
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: "18px" }, children: (communes || []).slice(0, 8).map((c) => /* @__PURE__ */ jsx(MuniCard, { commune: c, onClick: () => setFicheCommune(c) }, c.slug)) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "py-12 sm:py-20", style: { background: "#f3f8fd" }, children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsxs("div", { className: "mb-10", children: [
        /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "Actualités" }),
        /* @__PURE__ */ jsx("h2", { className: "font-serif text-bleu-ng", style: { fontSize: "clamp(1.8rem, 4vw, 2.7rem)", marginBottom: ".4rem" }, children: "L'action du Gouverneur" }),
        /* @__PURE__ */ jsx("p", { className: "text-gris", style: { fontSize: "1.04rem" }, children: "Articles, reportages photo, vidéos et infographies sur les activités et réalisations du Gouvernorat." })
      ] }),
      /* @__PURE__ */ jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))", gap: "22px" }, children: [
        (actualites || []).length > 0 && /* @__PURE__ */ jsx(FeaturedArticle, { article: actualites[0] }),
        (actualites || []).slice(1).map((a) => /* @__PURE__ */ jsx(ArtCard, { article: a }, a.id))
      ] }),
      /* @__PURE__ */ jsx("div", { className: "text-center mt-8", children: /* @__PURE__ */ jsxs(Link, { href: "/actualites", className: "inline-flex items-center gap-2 font-semibold text-[.92rem] px-5 py-3 rounded-full transition-all", style: { background: "#14609E", color: "#fff" }, children: [
        "Toutes les actualités ",
        ICO_ARROW
      ] }) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "py-12 sm:py-20", children: /* @__PURE__ */ jsxs("div", { className: "wrap agenda-media-grid", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "Agenda" }),
        /* @__PURE__ */ jsx("h2", { className: "font-serif text-bleu-ng", style: { fontSize: "1.9rem", marginBottom: "1rem" }, children: "Prochains rendez-vous" }),
        /* @__PURE__ */ jsx("div", { children: (evenements || []).slice(0, 3).map((e) => {
          const d = new Date(e.date);
          return /* @__PURE__ */ jsxs("div", { className: "event-row", children: [
            /* @__PURE__ */ jsxs("div", { className: "text-right", children: [
              /* @__PURE__ */ jsx("span", { className: "font-serif block text-bleu-ng font-semibold", style: { fontSize: "1.7rem", lineHeight: 1 }, children: d.getDate() }),
              /* @__PURE__ */ jsx("small", { className: "font-label uppercase tracking-wider text-gris", style: { fontSize: ".66rem" }, children: d.toLocaleDateString("fr-FR", { month: "short" }) })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "pl-7 border-l-2 border-azur-pale relative", children: [
              /* @__PURE__ */ jsx("span", { className: "absolute bg-or rounded-full border-[3px] border-white", style: { left: "-7px", top: "4px", width: "12px", height: "12px", boxShadow: "0 0 0 2px #E3C878" } }),
              /* @__PURE__ */ jsx("h4", { className: "font-serif text-bleu-ng", style: { fontSize: "1.15rem", marginBottom: "3px" }, children: e.titre }),
              e.lieu && /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5 text-gris", style: { fontSize: ".84rem" }, children: [
                ICO_PIN,
                " ",
                e.lieu
              ] })
            ] })
          ] }, e.id);
        }) }),
        /* @__PURE__ */ jsxs(Link, { href: "/agenda", className: "inline-flex items-center gap-2 font-semibold text-[.92rem] px-5 py-3 rounded-full transition-all mt-5 border border-gris-clair text-bleu-ng hover:border-azur hover:text-azur", children: [
          "Agenda complet ",
          ICO_ARROW
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "Médiathèque" }),
        /* @__PURE__ */ jsx("h2", { className: "font-serif text-bleu-ng", style: { fontSize: "1.9rem", marginBottom: "1rem" }, children: "Discours & mémoire" }),
        /* @__PURE__ */ jsxs("div", { className: "relative overflow-hidden rounded-[18px] mb-4", style: { background: "linear-gradient(150deg, #0b3d74, #082a52)", padding: "26px" }, children: [
          /* @__PURE__ */ jsx("span", { className: "absolute font-serif", style: { top: "8px", right: "18px", fontSize: "3.4rem", color: "rgba(227,200,120,.4)", lineHeight: 1 }, children: '"' }),
          /* @__PURE__ */ jsx("p", { className: "font-serif italic relative z-10", style: { fontSize: "1.12rem", fontWeight: 500, color: "#fff" }, children: citation || "Extrait de discours marquant du Gouverneur — à intégrer depuis les archives officielles." }),
          /* @__PURE__ */ jsx("small", { className: "block mt-4 font-label uppercase tracking-wider", style: { fontSize: ".64rem", color: "#9fc0e0" }, children: "Médiathèque · Citations" })
        ] }),
        /* @__PURE__ */ jsxs(Link, { href: "/mediatheque", className: "inline-flex items-center gap-2 font-semibold text-[.92rem] px-5 py-3 rounded-full transition-all", style: { background: "#14609E", color: "#fff" }, children: [
          "Discours, citations & galerie ",
          ICO_ARROW
        ] })
      ] })
    ] }) }),
    ficheCommune && /* @__PURE__ */ jsx(FicheCommune, { commune: ficheCommune, onClose: () => setFicheCommune(null) })
  ] });
}
function MuniCard({ commune: c, onClick }) {
  return /* @__PURE__ */ jsxs(
    "div",
    {
      onClick,
      className: "rounded-[18px] overflow-hidden cursor-pointer transition-all hover:-translate-y-1",
      style: { background: "#fff", border: "1px solid #E2E9F1" },
      onMouseEnter: (e) => {
        e.currentTarget.style.boxShadow = "0 18px 50px -22px rgba(7,26,51,.35)";
        e.currentTarget.style.borderColor = "transparent";
      },
      onMouseLeave: (e) => {
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.borderColor = "#E2E9F1";
      },
      children: [
        /* @__PURE__ */ jsx("div", { className: "h-[88px] flex items-end p-3", style: { background: `linear-gradient(135deg, ${c.couleur || "#14609E"}, #0a2f59)` }, children: /* @__PURE__ */ jsx("span", { className: "font-label uppercase tracking-wider text-white text-[.58rem] px-2 py-1 rounded", style: { background: "rgba(7,26,51,.35)", backdropFilter: "blur(3px)" }, children: c.prefecture || "" }) }),
        /* @__PURE__ */ jsxs("div", { className: "p-4", children: [
          /* @__PURE__ */ jsx("h4", { className: "font-serif text-bleu-ng", style: { fontSize: "1.2rem", marginBottom: "3px" }, children: c.nom }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5 text-gris", style: { fontSize: ".8rem" }, children: [
            ICO_PIN,
            " Commune de Ngazidja"
          ] }),
          /* @__PURE__ */ jsxs("span", { className: "mt-3 font-label uppercase tracking-wider text-azur font-semibold flex items-center gap-1.5", style: { fontSize: ".72rem" }, children: [
            "Page de la commune ",
            ICO_ARROW
          ] })
        ] })
      ]
    }
  );
}
function FeaturedArticle({ article: a }) {
  const kindColors = { video: { bg: "#fdeceb", color: "#c0392b" }, photo: { bg: "#e7f1fb", color: "#14609E" }, info: { bg: "#eaf6f0", color: "#1F7A5C" } };
  const k = kindColors[a.type] || { bg: "#e7f1fb", color: "#14609E" };
  return /* @__PURE__ */ jsxs(Link, { href: `/actualites/${a.slug}`, className: "featured-article block rounded-[18px] overflow-hidden border border-ligne bg-white transition-all hover:shadow-md cursor-pointer", children: [
    /* @__PURE__ */ jsxs("div", { className: "min-h-[300px] relative overflow-hidden", style: { background: "linear-gradient(135deg, #1d6e8c, #0a3a5a)" }, children: [
      a.media_principal ? /* @__PURE__ */ jsx("img", { src: `/storage/${a.media_principal}`, alt: a.titre, className: "absolute inset-0 w-full h-full object-cover", loading: "lazy", decoding: "async" }) : /* @__PURE__ */ jsx("div", { className: "absolute inset-0 flex items-center justify-center", children: /* @__PURE__ */ jsxs("svg", { className: "w-12 h-12 text-white/70", viewBox: "0 0 24 24", fill: "currentColor", children: [
        /* @__PURE__ */ jsx("circle", { cx: "12", cy: "12", r: "11", opacity: ".25" }),
        /* @__PURE__ */ jsx("path", { d: "M10 8l6 4-6 4Z" })
      ] }) }),
      /* @__PURE__ */ jsx("span", { className: "absolute bottom-3 left-3 font-label uppercase tracking-wider text-[.6rem]", style: { color: "rgba(255,255,255,.8)", zIndex: 1 }, children: "À la une" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "featured-article-text p-9 flex flex-col justify-center", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2.5 mb-2", children: [
        /* @__PURE__ */ jsx("span", { className: "font-label text-[.62rem] uppercase tracking-wider font-semibold px-2 py-0.5 rounded", style: { background: k.bg, color: k.color }, children: "À la une" }),
        /* @__PURE__ */ jsxs("span", { className: "text-gris text-xs", children: [
          a.categorie,
          " · ",
          formatDate(a.date_publication)
        ] })
      ] }),
      /* @__PURE__ */ jsx("h3", { className: "font-serif text-bleu-ng mb-3", style: { fontSize: "1.7rem" }, children: a.titre }),
      /* @__PURE__ */ jsx("p", { className: "text-gris", style: { fontSize: ".95rem" }, children: a.extrait }),
      /* @__PURE__ */ jsx("div", { className: "mt-5", children: /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-2 font-semibold text-[.92rem] px-5 py-3 rounded-full", style: { background: "linear-gradient(135deg, #C8A24A, #E3C878)", color: "#3a2c06" }, children: [
        "Lire l'article ",
        ICO_ARROW
      ] }) })
    ] })
  ] });
}
function ArtCard({ article: a }) {
  const kindColors = { video: { bg: "#fdeceb", color: "#c0392b" }, photo: { bg: "#e7f1fb", color: "#14609E" }, info: { bg: "#eaf6f0", color: "#1F7A5C" } };
  const k = kindColors[a.type] || { bg: "#e7f1fb", color: "#14609E" };
  return /* @__PURE__ */ jsxs(Link, { href: `/actualites/${a.slug}`, className: "block rounded-[18px] overflow-hidden border border-ligne bg-white transition-all hover:-translate-y-1 cursor-pointer", onMouseEnter: (e) => e.currentTarget.style.boxShadow = "0 18px 50px -22px rgba(7,26,51,.35)", onMouseLeave: (e) => e.currentTarget.style.boxShadow = "none", children: [
    /* @__PURE__ */ jsx("div", { className: "h-40 relative overflow-hidden", style: { background: "linear-gradient(135deg, #0c4a86, #0a2f59)" }, children: a.media_principal ? /* @__PURE__ */ jsx("img", { src: `/storage/${a.media_principal}`, alt: a.titre, className: "absolute inset-0 w-full h-full object-cover", loading: "lazy", decoding: "async" }) : /* @__PURE__ */ jsx("div", { className: "absolute inset-0 flex items-center justify-center", children: /* @__PURE__ */ jsxs("svg", { className: "w-10 h-10 text-white/60", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.6", children: [
      /* @__PURE__ */ jsx("rect", { x: "3", y: "7", width: "18", height: "13", rx: "2" }),
      /* @__PURE__ */ jsx("path", { d: "M8 7l2-3h4l2 3" }),
      /* @__PURE__ */ jsx("circle", { cx: "12", cy: "13", r: "3.5" })
    ] }) }) }),
    /* @__PURE__ */ jsxs("div", { className: "p-5 flex flex-col flex-1", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2.5 mb-2", children: [
        /* @__PURE__ */ jsx("span", { className: "font-label text-[.62rem] uppercase tracking-wider font-semibold px-2 py-0.5 rounded", style: { background: k.bg, color: k.color }, children: a.type }),
        /* @__PURE__ */ jsx("span", { className: "text-gris text-xs", children: a.categorie })
      ] }),
      /* @__PURE__ */ jsx("h4", { className: "font-serif text-bleu-ng mb-2", style: { fontSize: "1.12rem", lineHeight: 1.2 }, children: a.titre }),
      /* @__PURE__ */ jsx("p", { className: "text-gris flex-1", style: { fontSize: ".86rem" }, children: a.extrait }),
      /* @__PURE__ */ jsx("div", { className: "flex items-center gap-2 mt-3 font-label uppercase tracking-wider text-gris", style: { fontSize: ".66rem" }, children: formatDate(a.date_publication) })
    ] })
  ] });
}
function initiales(nom) {
  return (nom || "").split(" ").map((w) => w[0] || "").slice(0, 2).join("").toUpperCase();
}
function formatDate(date) {
  if (!date) return "";
  return new Date(date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}
export {
  Home as default
};
