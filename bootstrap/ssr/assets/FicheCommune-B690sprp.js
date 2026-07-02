import { jsx, jsxs } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { router, Link } from "@inertiajs/react";
function CarteNgazidja({ communes, prefectures, onSelect, onHoverPref }) {
  const [hovered, setHovered] = useState(null);
  const prefMap = {};
  (prefectures || []).forEach((p) => {
    prefMap[p.nom] = p;
  });
  function handleClick(commune) {
    if (onSelect) {
      onSelect(commune);
    } else {
      router.visit(`/communes/${commune.slug}`);
    }
  }
  const karthalaPath = "M214.6,592.2 L214.1,595.7 L215.7,598.4 L216.9,598.9 L221.9,596.2 L227.7,597.8 L230.3,601.0 L231.7,605.4 L228.2,614.2 L223.4,617.6 L222.7,624.0 L220.9,626.7 L213.9,628.9 L209.8,627.9 L208.3,625.3 L202.2,622.4 L200.0,619.1 L199.8,616.7 L201.5,614.7 L199.7,610.2 L200.1,606.9 L202.4,606.3 L203.6,604.1 L201.5,601.5 L201.8,599.8 L197.6,595.6 L196.7,591.7 L201.2,584.1 L205.6,582.6 L211.9,585.6 L214.6,592.2Z";
  return /* @__PURE__ */ jsx("div", { className: "relative w-full", children: /* @__PURE__ */ jsxs(
    "svg",
    {
      viewBox: "0 0 448 880.3",
      role: "img",
      "aria-label": "Carte des communes de Ngazidja",
      className: "w-full h-auto",
      style: { maxHeight: "620px" },
      children: [
        /* @__PURE__ */ jsxs("defs", { children: [
          /* @__PURE__ */ jsxs("radialGradient", { id: "sea", cx: "50%", cy: "30%", r: "80%", children: [
            /* @__PURE__ */ jsx("stop", { offset: "0", stopColor: "#0d447e" }),
            /* @__PURE__ */ jsx("stop", { offset: "1", stopColor: "#06203f" })
          ] }),
          /* @__PURE__ */ jsxs("filter", { id: "commune-glow", children: [
            /* @__PURE__ */ jsx("feGaussianBlur", { stdDeviation: "3", result: "blur" }),
            /* @__PURE__ */ jsx("feComposite", { in: "SourceGraphic", in2: "blur", operator: "over" })
          ] })
        ] }),
        /* @__PURE__ */ jsx("rect", { width: "448", height: "880.3", fill: "url(#sea)", rx: "20" }),
        (communes || []).map((c) => {
          const isHovered = hovered === c.slug;
          const color = c.couleur || "#888";
          return /* @__PURE__ */ jsx(
            "path",
            {
              d: c.svg_path,
              fill: isHovered ? lighten(color, 30) : color,
              stroke: isHovered ? "#E3C878" : "rgba(255,255,255,0.25)",
              strokeWidth: isHovered ? 1.5 : 0.8,
              style: { cursor: "pointer", transition: "fill .15s, stroke .15s" },
              tabIndex: 0,
              role: "button",
              "aria-label": `Commune de ${c.nom}`,
              onMouseEnter: () => {
                setHovered(c.slug);
                onHoverPref && onHoverPref(c.prefecture_id);
              },
              onMouseLeave: () => {
                setHovered(null);
              },
              onClick: () => handleClick(c),
              onKeyDown: (e) => e.key === "Enter" && handleClick(c)
            },
            c.slug
          );
        }),
        /* @__PURE__ */ jsx(
          "path",
          {
            d: karthalaPath,
            fill: "#5a2d22",
            stroke: "#e25b3a",
            strokeWidth: "1.2",
            style: { pointerEvents: "none" }
          }
        ),
        /* @__PURE__ */ jsx(
          "text",
          {
            x: "217",
            y: "624",
            fontFamily: "var(--label, Archivo, sans-serif)",
            fontSize: "8",
            fill: "#ffd98a",
            textAnchor: "middle",
            letterSpacing: "1",
            style: { pointerEvents: "none" },
            children: "KARTHALA"
          }
        ),
        (prefectures || []).map((p) => /* @__PURE__ */ jsxs("g", { style: { pointerEvents: "none" }, children: [
          /* @__PURE__ */ jsx(
            "text",
            {
              x: p.label_x,
              y: p.label_y - 4,
              textAnchor: "middle",
              fontSize: "9.5",
              fontWeight: "600",
              fontFamily: "Arial, sans-serif",
              fill: "#fff",
              opacity: "0.9",
              children: shortPref(p.nom, 0)
            }
          ),
          /* @__PURE__ */ jsx(
            "text",
            {
              x: p.label_x,
              y: p.label_y + 9,
              textAnchor: "middle",
              fontSize: "8.5",
              fontFamily: "Arial, sans-serif",
              fill: "#fff",
              opacity: "0.7",
              children: shortPref(p.nom, 1)
            }
          )
        ] }, p.id || p.nom)),
        hovered && (() => {
          const c = communes.find((x) => x.slug === hovered);
          if (!c) return null;
          return /* @__PURE__ */ jsxs("g", { style: { pointerEvents: "none" }, children: [
            /* @__PURE__ */ jsx(
              "rect",
              {
                x: c.centroid_x - 42,
                y: c.centroid_y - 22,
                width: "84",
                height: "18",
                rx: "6",
                fill: "rgba(7,26,51,.88)"
              }
            ),
            /* @__PURE__ */ jsx(
              "text",
              {
                x: c.centroid_x,
                y: c.centroid_y - 9,
                textAnchor: "middle",
                fontSize: "9",
                fontWeight: "600",
                fontFamily: "Arial, sans-serif",
                fill: "#E3C878",
                children: c.nom
              }
            )
          ] });
        })()
      ]
    }
  ) });
}
function shortPref(nom, part) {
  if (!nom) return "";
  const parts = nom.split(/[–-]/);
  return (parts[part] || "").trim();
}
function lighten(hex, amount) {
  const num = parseInt(hex.replace("#", ""), 16);
  const r = Math.min(255, (num >> 16) + amount);
  const g = Math.min(255, (num >> 8 & 255) + amount);
  const b = Math.min(255, (num & 255) + amount);
  return `rgb(${r},${g},${b})`;
}
function FicheCommune({ commune, onClose }) {
  useEffect(() => {
    if (!commune) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [commune, onClose]);
  if (!commune) return null;
  const couleur = commune.couleur || "#08457E";
  const maire = (commune.elus || []).find((e) => e.role === "maire");
  const adjoints = (commune.elus || []).filter((e) => e.role === "1er_adjoint" || e.role === "2e_adjoint");
  return /* @__PURE__ */ jsx(
    "div",
    {
      role: "dialog",
      "aria-modal": "true",
      "aria-label": `Fiche de la commune de ${commune.nom}`,
      onClick: (e) => {
        if (e.target === e.currentTarget) onClose();
      },
      style: {
        position: "fixed",
        inset: 0,
        background: "rgba(7,26,51,.55)",
        backdropFilter: "blur(4px)",
        zIndex: 200,
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        padding: "5vh 18px",
        overflowY: "auto"
      },
      children: /* @__PURE__ */ jsxs("div", { style: {
        background: "#fff",
        borderRadius: "24px",
        maxWidth: "760px",
        width: "100%",
        overflow: "hidden",
        boxShadow: "0 40px 90px -30px rgba(0,0,0,.5)"
      }, children: [
        /* @__PURE__ */ jsxs("div", { className: "modal-hd", style: {
          background: "linear-gradient(135deg,#08457E,#0a3360)",
          color: "#fff",
          padding: "26px 28px",
          position: "relative"
        }, children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: onClose,
              "aria-label": "Fermer",
              style: {
                position: "absolute",
                top: "18px",
                right: "20px",
                fontSize: "1.4rem",
                color: "#cfe0f2",
                lineHeight: 1,
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: 0
              },
              children: "✕"
            }
          ),
          /* @__PURE__ */ jsxs("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "10px" }, children: [
            commune.prefecture && /* @__PURE__ */ jsx(Pill, { children: commune.prefecture }),
            commune.est_chef_lieu && /* @__PURE__ */ jsx(Pill, { children: "Chef-lieu" }),
            /* @__PURE__ */ jsx(Pill, { children: "Ngazidja" })
          ] }),
          /* @__PURE__ */ jsx("h3", { style: {
            fontFamily: "Fraunces, serif",
            fontSize: "1.9rem",
            fontWeight: 600,
            margin: 0
          }, children: commune.nom })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "modal-bd", style: { padding: "26px 28px" }, children: [
          maire && /* @__PURE__ */ jsxs("div", { style: {
            display: "flex",
            gap: "16px",
            alignItems: "center",
            paddingBottom: "20px",
            borderBottom: "1px solid #E2E9F1",
            marginBottom: "20px"
          }, children: [
            /* @__PURE__ */ jsx(Avatar, { couleur, size: 64, radius: 14, fontSize: "1.3rem", children: initials(maire.nom) }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("div", { style: {
                fontFamily: "Archivo, sans-serif",
                fontSize: ".66rem",
                letterSpacing: ".1em",
                textTransform: "uppercase",
                color: "#C8A24A"
              }, children: "Maire de la commune" }),
              /* @__PURE__ */ jsx("div", { style: {
                fontFamily: "Fraunces, serif",
                fontWeight: 600,
                fontSize: "1.2rem",
                color: "#08457E"
              }, children: maire.nom })
            ] })
          ] }),
          (commune.population || commune.foyers || commune.nb_conseillers || commune.nb_villages) && /* @__PURE__ */ jsxs("div", { className: "modal-stat-grid", style: {
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: "12px",
            marginBottom: "22px"
          }, children: [
            commune.population != null && /* @__PURE__ */ jsx(StatBox, { label: "Habitants", children: fmt(commune.population) }),
            commune.foyers != null && /* @__PURE__ */ jsx(StatBox, { label: "Foyers", children: fmt(commune.foyers) }),
            commune.nb_conseillers != null && /* @__PURE__ */ jsx(StatBox, { label: "Conseillers", children: commune.nb_conseillers }),
            commune.nb_villages != null && /* @__PURE__ */ jsx(StatBox, { label: "Localités", children: commune.nb_villages })
          ] }),
          (adjoints.length > 0 || commune.nb_conseillers) && /* @__PURE__ */ jsxs("div", { style: { display: "flex", gap: "14px", flexWrap: "wrap", marginBottom: "22px" }, children: [
            adjoints.map((a) => /* @__PURE__ */ jsx(AdjointCard, { couleur, nom: a.nom, role: roleLabel(a.role) }, a.id)),
            commune.nb_conseillers && /* @__PURE__ */ jsx(
              AdjointCard,
              {
                couleur: "#E8F1FA",
                textColor: "#14609E",
                initiale: "CA",
                role: "Conseil d'administration",
                nom: `${commune.nb_conseillers} membres`
              }
            )
          ] }),
          commune.atouts?.length || commune.defis?.length ? /* @__PURE__ */ jsxs("div", { className: "modal-atouts-grid", style: {
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "18px",
            marginBottom: "22px"
          }, children: [
            commune.atouts?.length > 0 && /* @__PURE__ */ jsx(MiniList, { title: "Atouts de la région", bullet: "▲", bulletColor: "#1F7A5C", items: commune.atouts }),
            commune.defis?.length > 0 && /* @__PURE__ */ jsx(MiniList, { title: "Défis", bullet: "●", bulletColor: "#C8A24A", items: commune.defis })
          ] }) : null,
          commune.gouvernance && /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx(MiniTitle, { children: "Gouvernance & gestion" }),
            /* @__PURE__ */ jsx("p", { style: { fontSize: ".9rem", color: "#5B6B7E", margin: 0 }, children: commune.gouvernance })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "modal-ft", style: {
          display: "flex",
          gap: "12px",
          flexWrap: "wrap",
          padding: "20px 28px",
          borderTop: "1px solid #E2E9F1",
          background: "#fafcfe"
        }, children: [
          /* @__PURE__ */ jsx(
            Link,
            {
              href: `/communes/${commune.slug}`,
              onClick: onClose,
              style: btnOr,
              children: "Consulter les articles de la commune →"
            }
          ),
          /* @__PURE__ */ jsx("button", { onClick: onClose, style: btnGhost, children: "Fermer" })
        ] })
      ] })
    }
  );
}
function Pill({ children }) {
  return /* @__PURE__ */ jsx("span", { style: {
    fontFamily: "Archivo, sans-serif",
    fontSize: ".64rem",
    letterSpacing: ".1em",
    textTransform: "uppercase",
    background: "rgba(255,255,255,.14)",
    border: "1px solid rgba(255,255,255,.2)",
    padding: "3px 9px",
    borderRadius: "999px"
  }, children });
}
function Avatar({ couleur, size, radius, fontSize, textColor, children }) {
  return /* @__PURE__ */ jsx("div", { style: {
    width: size,
    height: size,
    borderRadius: radius,
    flex: "none",
    display: "grid",
    placeItems: "center",
    background: couleur,
    color: textColor || "#fff",
    fontFamily: "Fraunces, serif",
    fontWeight: 600,
    fontSize,
    boxShadow: "0 2px 12px rgba(7,26,51,.08)"
  }, children });
}
function AdjointCard({ couleur, textColor, initiale, nom, role }) {
  return /* @__PURE__ */ jsxs("div", { style: { display: "flex", alignItems: "center", gap: "9px" }, children: [
    /* @__PURE__ */ jsx(Avatar, { couleur, size: 38, radius: 10, fontSize: ".85rem", textColor, children: initiale || initials(nom) }),
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("small", { style: {
        fontFamily: "Archivo, sans-serif",
        fontSize: ".58rem",
        letterSpacing: ".06em",
        textTransform: "uppercase",
        color: "#5B6B7E",
        display: "block"
      }, children: role }),
      /* @__PURE__ */ jsx("b", { style: { fontSize: ".84rem", color: "#071A33" }, children: nom })
    ] })
  ] });
}
function MiniTitle({ children }) {
  return /* @__PURE__ */ jsx("h5", { style: {
    fontFamily: "Archivo, sans-serif",
    fontSize: ".7rem",
    letterSpacing: ".1em",
    textTransform: "uppercase",
    color: "#14609E",
    marginBottom: "8px",
    marginTop: 0
  }, children });
}
function MiniList({ title, bullet, bulletColor, items }) {
  return /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsx(MiniTitle, { children: title }),
    /* @__PURE__ */ jsx("ul", { style: { listStyle: "none", padding: 0, margin: 0 }, children: items.map((item, i) => /* @__PURE__ */ jsxs("li", { style: {
      fontSize: ".9rem",
      padding: "4px 0 4px 18px",
      position: "relative",
      color: "#071A33"
    }, children: [
      /* @__PURE__ */ jsx("span", { style: {
        position: "absolute",
        left: 0,
        top: "7px",
        color: bulletColor,
        fontSize: bullet === "▲" ? ".6rem" : ".55rem"
      }, children: bullet }),
      item
    ] }, i)) })
  ] });
}
function StatBox({ label, children }) {
  return /* @__PURE__ */ jsxs("div", { style: {
    background: "#E8F1FA",
    borderRadius: "12px",
    padding: "12px",
    textAlign: "center"
  }, children: [
    /* @__PURE__ */ jsx("b", { style: {
      fontFamily: "Fraunces, serif",
      fontSize: "1.35rem",
      color: "#08457E",
      display: "block",
      fontWeight: 600
    }, children }),
    /* @__PURE__ */ jsx("small", { style: {
      fontFamily: "Archivo, sans-serif",
      fontSize: ".6rem",
      letterSpacing: ".06em",
      textTransform: "uppercase",
      color: "#5B6B7E"
    }, children: label })
  ] });
}
function initials(nom) {
  if (!nom) return "?";
  return nom.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
}
function fmt(n) {
  return Number(n).toLocaleString("fr-FR");
}
function roleLabel(role) {
  const map = {
    "maire": "Maire",
    "1er_adjoint": "1er Adjoint au maire",
    "2e_adjoint": "2e Adjoint au maire",
    "conseiller": "Conseiller municipal"
  };
  return map[role] || role;
}
const btnBase = {
  fontFamily: "Archivo, sans-serif",
  fontSize: ".82rem",
  letterSpacing: ".03em",
  padding: ".6rem 1.3rem",
  borderRadius: "999px",
  fontWeight: 600,
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  gap: ".5rem",
  textDecoration: "none",
  transition: "background .2s, transform .2s"
};
const btnOr = { ...btnBase, background: "#C8A24A", color: "#fff", border: "none" };
const btnGhost = {
  ...btnBase,
  background: "transparent",
  border: "1.5px solid #D6E0EA",
  color: "#071A33"
};
export {
  CarteNgazidja as C,
  FicheCommune as F
};
