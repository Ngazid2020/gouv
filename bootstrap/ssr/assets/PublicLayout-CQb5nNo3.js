import { jsxs, jsx } from "react/jsx-runtime";
import { usePage, Head, Link } from "@inertiajs/react";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
const SITE_NAME = "Gouvernorat de Ngazidja";
const BASE_URL = "https://gouvernorat-ngazidja.km";
const DEFAULT_OG_IMAGE = `${BASE_URL}/images/og-default.jpg`;
const ORG_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "GovernmentOrganization",
  name: "Gouvernorat de l'Île Autonome de Ngazidja",
  url: BASE_URL,
  logo: `${BASE_URL}/images/logo.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Palais du Gouvernorat, Mrodjuu",
    addressLocality: "Moroni",
    addressRegion: "Ngazidja",
    addressCountry: "KM"
  },
  sameAs: []
};
function SeoHead({
  title,
  description,
  image,
  type = "website",
  noIndex = false
}) {
  const { ziggy } = usePage().props;
  const url = ziggy?.location || BASE_URL;
  const fullTitle = title.includes("Ngazidja") || title.includes("Gouvernorat") ? title : `${title} — ${SITE_NAME}`;
  const ogImage = image ? image.startsWith("http") ? image : `${BASE_URL}/storage/${image}` : DEFAULT_OG_IMAGE;
  return /* @__PURE__ */ jsxs(Head, { children: [
    /* @__PURE__ */ jsx("title", { children: fullTitle }),
    description && /* @__PURE__ */ jsx("meta", { "head-key": "description", name: "description", content: description }),
    /* @__PURE__ */ jsx("meta", { "head-key": "robots", name: "robots", content: noIndex ? "noindex,nofollow" : "index,follow" }),
    /* @__PURE__ */ jsx("link", { "head-key": "canonical", rel: "canonical", href: url }),
    /* @__PURE__ */ jsx("meta", { "head-key": "og:type", property: "og:type", content: type }),
    /* @__PURE__ */ jsx("meta", { "head-key": "og:site_name", property: "og:site_name", content: SITE_NAME }),
    /* @__PURE__ */ jsx("meta", { "head-key": "og:title", property: "og:title", content: fullTitle }),
    /* @__PURE__ */ jsx("meta", { "head-key": "og:url", property: "og:url", content: url }),
    /* @__PURE__ */ jsx("meta", { "head-key": "og:image", property: "og:image", content: ogImage }),
    /* @__PURE__ */ jsx("meta", { "head-key": "og:image:width", property: "og:image:width", content: "1200" }),
    /* @__PURE__ */ jsx("meta", { "head-key": "og:image:height", property: "og:image:height", content: "630" }),
    description && /* @__PURE__ */ jsx("meta", { "head-key": "og:description", property: "og:description", content: description }),
    /* @__PURE__ */ jsx("meta", { "head-key": "twitter:card", name: "twitter:card", content: "summary_large_image" }),
    /* @__PURE__ */ jsx("meta", { "head-key": "twitter:title", name: "twitter:title", content: fullTitle }),
    /* @__PURE__ */ jsx("meta", { "head-key": "twitter:image", name: "twitter:image", content: ogImage }),
    description && /* @__PURE__ */ jsx("meta", { "head-key": "twitter:description", name: "twitter:description", content: description }),
    /* @__PURE__ */ jsx(
      "script",
      {
        "head-key": "jsonld-org",
        type: "application/ld+json",
        dangerouslySetInnerHTML: { __html: JSON.stringify(ORG_SCHEMA) }
      }
    )
  ] });
}
function LogoSVG({ size = 46, id = "h" }) {
  const tp = `tp${id}`;
  const bp = `bp${id}`;
  return /* @__PURE__ */ jsxs("svg", { width: size, height: size, viewBox: "0 0 120 120", "aria-label": "Emblème du Gouvernorat de Ngazidja", children: [
    /* @__PURE__ */ jsx("circle", { cx: "60", cy: "60", r: "60", fill: "#08457E" }),
    /* @__PURE__ */ jsx("circle", { cx: "60", cy: "60", r: "55.5", fill: "none", stroke: "#fff", strokeWidth: "1", opacity: ".5" }),
    /* @__PURE__ */ jsxs("defs", { children: [
      /* @__PURE__ */ jsx("path", { id: tp, d: "M 18,60 a 42,42 0 1 1 84,0" }),
      /* @__PURE__ */ jsx("path", { id: bp, d: "M 21,60 a 39,39 0 1 0 78,0" })
    ] }),
    /* @__PURE__ */ jsx("text", { fontFamily: "Arial, sans-serif", fontWeight: "700", fontSize: "11", fill: "#fff", letterSpacing: "2.4", children: /* @__PURE__ */ jsx("textPath", { href: `#${tp}`, startOffset: "50%", textAnchor: "middle", children: "GOUVERNORAT" }) }),
    /* @__PURE__ */ jsx("text", { fontFamily: "Arial, sans-serif", fontWeight: "700", fontSize: "10.5", fill: "#fff", letterSpacing: "2.4", children: /* @__PURE__ */ jsx("textPath", { href: `#${bp}`, startOffset: "50%", textAnchor: "middle", children: "DE NGAZIDJA" }) }),
    /* @__PURE__ */ jsx("g", { transform: "translate(30,34) scale(0.40)", children: /* @__PURE__ */ jsx("path", { d: "M47.8,80.4 L44.7,81.0 L44.6,80.9 L42.9,81.1 L41.7,80.6 L40.9,80.8 L37.5,79.1 L37.3,78.5 L36.6,78.2 L35.9,77.4 L35.7,76.9 L35.3,76.6 L35.2,75.9 L34.9,75.7 L34.3,74.0 L34.4,73.3 L34.1,73.0 L34.0,72.2 L33.6,71.6 L32.7,70.9 L32.3,70.2 L32.1,70.3 L31.9,70.0 L31.0,69.7 L30.3,69.1 L30.7,68.1 L30.1,67.0 L30.6,66.1 L30.0,66.1 L29.5,65.5 L29.4,65.5 L29.4,65.6 L29.3,65.8 L29.4,65.0 L29.1,63.9 L29.4,63.4 L28.8,62.6 L29.0,61.6 L30.4,59.8 L30.7,58.7 L31.3,57.8 L31.8,57.9 L32.3,57.6 L32.2,56.9 L31.9,56.7 L32.4,54.9 L33.6,53.7 L33.6,53.4 L34.2,53.3 L34.3,53.0 L34.2,52.0 L34.0,51.9 L34.2,51.5 L34.1,50.6 L33.6,50.3 L33.8,49.9 L33.4,48.7 L33.7,48.5 L33.8,47.9 L33.7,47.3 L33.9,46.6 L33.5,46.4 L33.3,45.7 L33.7,44.9 L33.5,44.4 L33.7,44.2 L33.4,43.8 L33.5,42.7 L33.4,42.4 L33.9,41.3 L33.9,41.0 L34.1,40.8 L34.1,40.2 L34.6,39.0 L34.6,38.2 L35.0,37.2 L34.9,36.7 L34.5,36.5 L34.3,36.0 L34.1,34.5 L34.4,33.3 L34.2,32.7 L35.8,29.0 L36.1,27.6 L35.7,26.7 L35.9,26.1 L35.8,25.7 L35.0,24.1 L35.2,23.6 L35.0,22.9 L35.1,22.3 L34.6,21.6 L34.6,20.8 L33.8,19.6 L34.0,19.2 L34.4,19.0 L34.5,17.5 L34.9,16.8 L34.8,15.8 L35.0,14.3 L35.6,13.8 L36.3,11.6 L38.7,10.1 L39.6,9.0 L40.2,8.8 L41.4,9.3 L41.5,9.1 L41.4,8.7 L41.7,8.4 L42.7,8.1 L43.2,8.2 L43.7,7.9 L44.7,7.9 L45.5,7.0 L46.3,7.2 L47.5,7.1 L48.3,7.7 L49.6,8.0 L50.2,8.0 L50.4,8.2 L51.2,8.2 L51.3,7.9 L52.4,8.3 L53.0,8.3 L53.4,8.9 L53.5,10.3 L53.7,10.3 L53.6,10.6 L53.8,10.7 L53.6,10.9 L53.8,11.1 L54.3,10.7 L54.4,11.0 L54.0,11.1 L53.9,11.9 L54.2,12.1 L54.2,12.4 L54.5,12.5 L55.6,13.7 L55.4,14.0 L55.8,14.9 L56.1,16.0 L55.9,17.3 L56.5,17.6 L56.0,18.8 L56.3,19.1 L56.0,19.1 L56.1,19.6 L55.5,20.0 L55.6,20.6 L55.3,21.0 L55.1,22.4 L55.3,22.5 L54.9,23.1 L55.1,23.4 L54.3,24.2 L53.8,25.5 L54.1,25.8 L54.1,26.1 L53.8,26.4 L53.8,27.0 L54.2,27.6 L54.0,28.0 L54.6,28.4 L55.1,29.4 L55.1,29.8 L54.8,30.0 L54.8,30.5 L55.0,30.7 L54.7,30.8 L54.8,31.4 L54.4,31.7 L54.7,31.7 L54.7,32.5 L54.4,32.7 L54.5,33.3 L54.3,33.5 L54.7,33.7 L54.8,34.2 L54.6,34.6 L54.9,35.0 L54.6,36.1 L54.8,36.4 L54.4,36.8 L54.5,37.6 L54.3,37.9 L53.8,37.9 L53.6,38.2 L53.7,39.3 L53.1,41.8 L53.4,42.3 L53.3,42.6 L53.6,42.7 L53.6,43.0 L52.8,43.5 L52.6,43.9 L53.4,46.0 L53.3,46.4 L54.0,47.6 L53.5,48.1 L53.6,48.3 L53.4,48.5 L53.4,49.5 L53.9,49.8 L53.9,50.3 L54.4,50.6 L54.4,51.1 L54.9,51.1 L55.2,51.3 L55.2,51.7 L55.7,51.8 L56.1,52.6 L56.7,52.8 L56.8,53.2 L57.1,53.3 L57.0,54.3 L57.3,54.7 L58.0,55.2 L58.3,55.7 L58.2,56.3 L58.7,57.4 L58.8,58.2 L59.6,58.6 L59.8,59.4 L59.6,59.9 L60.3,60.5 L60.4,60.9 L61.0,61.4 L61.6,63.0 L61.7,64.1 L62.1,64.4 L61.8,65.7 L62.2,66.3 L62.1,67.3 L62.4,68.3 L62.1,69.2 L61.6,70.0 L62.1,70.2 L62.1,70.7 L62.9,71.8 L63.2,73.1 L63.1,73.4 L63.8,74.6 L63.9,75.4 L63.8,75.6 L64.0,75.8 L64.5,75.8 L65.1,76.5 L65.2,77.0 L65.4,77.2 L65.4,77.7 L66.3,78.8 L66.3,79.8 L66.7,80.4 L67.3,80.5 L67.5,81.0 L67.8,81.0 L67.7,81.4 L68.1,81.7 L68.3,82.8 L68.8,82.8 L69.8,83.3 L69.8,83.6 L70.2,83.8 L70.2,84.8 L70.0,84.9 L70.2,85.4 L71.1,85.7 L71.2,86.2 L70.7,86.6 L70.7,87.0 L70.1,87.0 L69.3,87.6 L69.4,87.8 L69.0,88.2 L68.4,88.4 L68.3,88.8 L68.6,88.8 L68.9,89.1 L68.7,89.9 L68.1,90.9 L67.5,90.8 L67.3,91.0 L66.8,90.8 L66.6,91.2 L67.1,91.5 L66.8,91.9 L66.0,91.8 L65.5,92.5 L64.6,92.9 L64.7,92.6 L64.4,93.0 L64.0,92.9 L64.0,92.8 L63.5,93.0 L62.9,92.7 L62.3,92.8 L58.8,90.4 L58.0,89.3 L57.8,88.4 L57.5,88.1 L57.0,88.3 L56.6,88.1 L55.3,87.0 L55.0,86.5 L53.5,85.3 L52.0,83.3 L52.0,82.7 L51.6,81.6 L51.3,81.4 L50.9,81.5 L49.9,80.9 L47.8,80.4Z", fill: "#eef5fc" }) }),
    /* @__PURE__ */ jsx("path", { d: "M62 60 a11 11 0 1 1 -4.5-8.8 a8.3 8.3 0 1 0 4.5 8.8 Z", fill: "#08457E" }),
    /* @__PURE__ */ jsxs("g", { fill: "#C8A24A", children: [
      /* @__PURE__ */ jsx("circle", { cx: "60", cy: "49.5", r: "1.7" }),
      /* @__PURE__ */ jsx("circle", { cx: "66", cy: "55", r: "1.7" }),
      /* @__PURE__ */ jsx("circle", { cx: "66", cy: "65", r: "1.7" }),
      /* @__PURE__ */ jsx("circle", { cx: "60", cy: "70.5", r: "1.7" })
    ] })
  ] });
}
function CookieBanner() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const consent = localStorage.getItem("gouv_cookie_consent");
    if (!consent) setVisible(true);
  }, []);
  function accept() {
    localStorage.setItem("gouv_cookie_consent", "accepted");
    setVisible(false);
  }
  function refuse() {
    localStorage.setItem("gouv_cookie_consent", "refused");
    setVisible(false);
  }
  if (!visible) return null;
  return /* @__PURE__ */ jsxs(
    "div",
    {
      role: "dialog",
      "aria-label": "Consentement aux cookies",
      style: {
        position: "fixed",
        bottom: "1.25rem",
        left: "50%",
        transform: "translateX(-50%)",
        width: "min(calc(100% - 2rem), 680px)",
        background: "#071A33",
        border: "1px solid rgba(255,255,255,.1)",
        borderRadius: "18px",
        padding: "1.25rem 1.5rem",
        boxShadow: "0 24px 60px -16px rgba(0,0,0,.6)",
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        gap: "1rem"
      },
      children: [
        /* @__PURE__ */ jsxs("div", { style: { display: "flex", alignItems: "flex-start", gap: "12px" }, children: [
          /* @__PURE__ */ jsx("div", { style: { flexShrink: 0, width: "36px", height: "36px", borderRadius: "10px", background: "rgba(200,162,74,.15)", display: "grid", placeItems: "center" }, children: /* @__PURE__ */ jsxs("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "#C8A24A", strokeWidth: "2", "aria-hidden": "true", children: [
            /* @__PURE__ */ jsx("path", { d: "M12 22C17.5 22 22 17.5 22 12C21.3 12.1 20.7 12 20.1 11.7C19 11.1 18.4 9.9 18.5 8.7C17.3 8.8 16.1 8.2 15.5 7.1C15.1 6.4 15 5.6 15.2 4.9C14.2 4.3 13 4 12 4C6.5 4 2 8.5 2 14C2 17.3 3.8 20.2 6.5 21.6" }),
            /* @__PURE__ */ jsx("circle", { cx: "8.5", cy: "10.5", r: "1.5", fill: "#C8A24A", stroke: "none" }),
            /* @__PURE__ */ jsx("circle", { cx: "14", cy: "16", r: "1.5", fill: "#C8A24A", stroke: "none" }),
            /* @__PURE__ */ jsx("circle", { cx: "9.5", cy: "15.5", r: "1", fill: "#C8A24A", stroke: "none" })
          ] }) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("p", { style: { color: "#fff", fontWeight: 600, fontSize: ".95rem", marginBottom: ".3rem" }, children: "Ce site utilise des cookies" }),
            /* @__PURE__ */ jsxs("p", { style: { color: "#9ab0c8", fontSize: ".84rem", lineHeight: 1.5 }, children: [
              "Nous utilisons uniquement des cookies strictement nécessaires au fonctionnement du site (session sécurisée). Aucun cookie publicitaire ou de pistage n'est déposé.",
              " ",
              /* @__PURE__ */ jsx(Link, { href: "/confidentialite", style: { color: "#C8A24A", textDecoration: "underline" }, children: "En savoir plus" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { style: { display: "flex", gap: "10px", justifyContent: "flex-end", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: refuse,
              style: { fontFamily: "Archivo, sans-serif", fontSize: ".8rem", fontWeight: 600, letterSpacing: ".06em", textTransform: "uppercase", padding: ".55rem 1.1rem", borderRadius: "999px", border: "1.5px solid rgba(255,255,255,.2)", color: "#9ab0c8", background: "transparent", cursor: "pointer" },
              children: "Refuser"
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: accept,
              style: { fontFamily: "Archivo, sans-serif", fontSize: ".8rem", fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", padding: ".55rem 1.3rem", borderRadius: "999px", background: "linear-gradient(135deg, #C8A24A, #E3C878)", color: "#3a2c06", border: "none", cursor: "pointer", boxShadow: "0 6px 20px -8px rgba(200,162,74,.7)" },
              children: "Accepter"
            }
          )
        ] })
      ]
    }
  );
}
function useScrollReveal() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll("[data-reveal]").forEach((el) => {
        el.setAttribute("data-visible", "");
      });
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-visible", "");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.07, rootMargin: "0px 0px -28px 0px" }
    );
    const timer = setTimeout(() => {
      document.querySelectorAll("[data-reveal]").forEach((el) => {
        el.removeAttribute("data-visible");
        observer.observe(el);
      });
    }, 60);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  });
}
const NAV = [
  { href: "/", label: "Accueil" },
  { href: "/gouverneur", label: "Le Gouverneur" },
  { href: "/cabinet", label: "Cabinet" },
  { href: "/communes", label: "Communes" },
  { href: "/actualites", label: "Actualités" },
  { href: "/mediatheque", label: "Médiathèque" },
  { href: "/agenda", label: "Agenda" }
];
function PublicLayout({ children, title }) {
  const { url } = usePage();
  const path = url.split("?")[0];
  const [open, setOpen] = useState(false);
  useScrollReveal();
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen flex flex-col", children: [
    /* @__PURE__ */ jsx("div", { className: "bg-bleu-ng text-[#cfe0f2] text-xs hidden sm:block", children: /* @__PURE__ */ jsxs("div", { className: "wrap flex justify-between items-center h-[34px] font-label tracking-wider", children: [
      /* @__PURE__ */ jsx("span", { className: "uppercase tracking-widest text-[0.72rem]", children: "Union des Comores · Île Autonome de Ngazidja" }),
      /* @__PURE__ */ jsxs("span", { className: "flex gap-5 items-center", children: [
        /* @__PURE__ */ jsx(Link, { href: "/agenda", className: "opacity-80 hover:opacity-100 transition-opacity", children: "Agenda" }),
        /* @__PURE__ */ jsx(Link, { href: "/contact", className: "opacity-80 hover:opacity-100 transition-opacity", children: "Contact" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs("header", { className: "sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-ligne shadow-soft", children: [
      /* @__PURE__ */ jsxs("div", { className: "wrap flex items-center justify-between h-[74px]", children: [
        /* @__PURE__ */ jsxs(Link, { href: "/", className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsx(LogoSVG, { size: 46, id: "hdr" }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("strong", { className: "font-serif text-[1.06rem] text-bleu-ng block leading-tight", children: "Gouvernorat de Ngazidja" }),
            /* @__PURE__ */ jsx("span", { className: "font-label text-[0.62rem] tracking-[.22em] uppercase text-gris hidden sm:block", children: "Île Autonome · Grande Comore" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("nav", { className: "hidden lg:flex gap-1 items-center", children: [
          NAV.map(({ href, label }) => {
            const active = url === href || href !== "/" && url.startsWith(href);
            return /* @__PURE__ */ jsx(
              Link,
              {
                href,
                className: `text-[0.9rem] font-medium px-3 py-2 rounded-[9px] transition-colors relative ${active ? "text-bleu-ng after:absolute after:left-3 after:right-3 after:bottom-1 after:h-0.5 after:bg-or after:rounded-full" : "text-bleu-nuit hover:bg-azur-pale hover:text-bleu-ng"}`,
                children: label
              },
              href
            );
          }),
          /* @__PURE__ */ jsxs(
            "a",
            {
              href: "/admin",
              className: "ml-3 inline-flex items-center gap-1.5 font-label text-[0.78rem] uppercase tracking-wider font-semibold px-3.5 py-2 rounded-full bg-bleu-ng text-white hover:bg-bleu-nuit transition-colors",
              children: [
                /* @__PURE__ */ jsxs("svg", { width: "13", height: "13", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", "aria-hidden": "true", children: [
                  /* @__PURE__ */ jsx("rect", { x: "3", y: "11", width: "18", height: "11", rx: "2" }),
                  /* @__PURE__ */ jsx("path", { d: "M7 11V7a5 5 0 0 1 10 0v4" })
                ] }),
                "Admin"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxs(
          "button",
          {
            className: "lg:hidden flex flex-col gap-[5px] p-2",
            onClick: () => setOpen(!open),
            "aria-label": "Menu",
            children: [
              /* @__PURE__ */ jsx("span", { className: `w-6 h-0.5 bg-bleu-ng rounded-full transition-transform ${open ? "rotate-45 translate-y-[7px]" : ""}` }),
              /* @__PURE__ */ jsx("span", { className: `w-6 h-0.5 bg-bleu-ng rounded-full transition-opacity ${open ? "opacity-0" : ""}` }),
              /* @__PURE__ */ jsx("span", { className: `w-6 h-0.5 bg-bleu-ng rounded-full transition-transform ${open ? "-rotate-45 -translate-y-[7px]" : ""}` })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsx(AnimatePresence, { initial: false, children: open && /* @__PURE__ */ jsxs(
        motion.div,
        {
          initial: { opacity: 0, height: 0 },
          animate: { opacity: 1, height: "auto" },
          exit: { opacity: 0, height: 0 },
          transition: { duration: 0.22, ease: [0.4, 0, 0.2, 1] },
          className: "lg:hidden border-t border-ligne bg-white px-4 pb-4 overflow-hidden",
          children: [
            NAV.map(({ href, label }) => /* @__PURE__ */ jsx(
              Link,
              {
                href,
                onClick: () => setOpen(false),
                className: "block py-3 px-2 text-[0.95rem] font-medium border-b border-ligne/50 last:border-0 text-bleu-nuit hover:text-bleu-ng",
                children: label
              },
              href
            )),
            /* @__PURE__ */ jsxs(
              "a",
              {
                href: "/admin",
                onClick: () => setOpen(false),
                className: "mt-3 flex items-center gap-2 px-3 py-3 rounded-[12px] bg-bleu-ng text-white font-semibold text-[0.92rem]",
                children: [
                  /* @__PURE__ */ jsxs("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", "aria-hidden": "true", children: [
                    /* @__PURE__ */ jsx("rect", { x: "3", y: "11", width: "18", height: "11", rx: "2" }),
                    /* @__PURE__ */ jsx("path", { d: "M7 11V7a5 5 0 0 1 10 0v4" })
                  ] }),
                  "Espace Administration"
                ]
              }
            )
          ]
        },
        "mobile-menu"
      ) })
    ] }),
    /* @__PURE__ */ jsx(AnimatePresence, { mode: "wait", initial: false, children: /* @__PURE__ */ jsx(
      motion.main,
      {
        className: "flex-1",
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -6 },
        transition: { duration: 0.22, ease: [0.4, 0, 0.2, 1] },
        children
      },
      path
    ) }),
    /* @__PURE__ */ jsx(CookieBanner, {}),
    /* @__PURE__ */ jsx("footer", { className: "bg-bleu-nuit text-[#9ab0c8] pt-14 pb-8", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12", children: [
        /* @__PURE__ */ jsxs("div", { className: "lg:col-span-2", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
            /* @__PURE__ */ jsx(LogoSVG, { size: 52, id: "ftr" }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("strong", { className: "font-serif text-white block text-[1.1rem] leading-tight", children: "Gouvernorat de Ngazidja" }),
              /* @__PURE__ */ jsx("span", { className: "font-label text-[0.62rem] tracking-widest uppercase text-[#6a8aaa]", children: "Île Autonome · Grande Comore" })
            ] })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "text-sm leading-relaxed max-w-sm", children: "Portail institutionnel du Gouvernorat de l'Île Autonome de Ngazidja. La référence numérique de l'administration générale de l'île." }),
          /* @__PURE__ */ jsxs("div", { className: "flex gap-3 mt-5", children: [
            /* @__PURE__ */ jsx("a", { href: "#", "aria-label": "Facebook", className: "w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-azur/30 transition-colors", children: /* @__PURE__ */ jsx("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ jsx("path", { d: "M14 9h3V6h-3c-2 0-3 1-3 3v2H8v3h3v7h3v-7h3l1-3h-4V9c0-.5.4-1 1-1Z" }) }) }),
            /* @__PURE__ */ jsx("a", { href: "#", "aria-label": "YouTube", className: "w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-azur/30 transition-colors", children: /* @__PURE__ */ jsx("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ jsx("path", { d: "M23 12c0-2-.2-3.4-.4-4.2-.3-.9-1-1.5-1.9-1.6C18.6 6 12 6 12 6s-6.6 0-8.7.2c-.9.1-1.6.7-1.9 1.6C1.2 8.6 1 10 1 12s.2 3.4.4 4.2c.3.9 1 1.5 1.9 1.6C5.4 18 12 18 12 18s6.6 0 8.7-.2c.9-.1 1.6-.7 1.9-1.6.2-.8.4-2.2.4-4.2ZM10 15V9l5 3-5 3Z" }) }) }),
            /* @__PURE__ */ jsx("a", { href: "#", "aria-label": "X", className: "w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-azur/30 transition-colors", children: /* @__PURE__ */ jsx("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ jsx("path", { d: "M18 3h3l-7 8 8 10h-6l-5-6-5 6H-.5l7.5-9L0 3h6l4 5 5-5Z", transform: "translate(2)" }) }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h4", { className: "font-label text-xs uppercase tracking-widest text-or font-semibold mb-4", children: "Navigation" }),
          /* @__PURE__ */ jsx("ul", { className: "space-y-2 text-sm", children: NAV.map(({ href, label }) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { href, className: "hover:text-white transition-colors", children: label }) }, href)) })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h4", { className: "font-label text-xs uppercase tracking-widest text-or font-semibold mb-4", children: "Contact" }),
          /* @__PURE__ */ jsxs("address", { className: "not-italic text-sm space-y-2 leading-relaxed", children: [
            /* @__PURE__ */ jsxs("p", { children: [
              "Palais du Gouvernorat",
              /* @__PURE__ */ jsx("br", {}),
              "Mrodjuu, Moroni"
            ] }),
            /* @__PURE__ */ jsx("p", { children: "Ngazidja — Union des Comores" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-[#6a8aaa]", children: [
        /* @__PURE__ */ jsxs("span", { children: [
          "© ",
          (/* @__PURE__ */ new Date()).getFullYear(),
          " Gouvernorat de l'Île Autonome de Ngazidja"
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex gap-4 items-center font-label uppercase tracking-wider", children: [
          /* @__PURE__ */ jsx(Link, { href: "/mentions-legales", className: "hover:text-white transition-colors", children: "Mentions légales" }),
          /* @__PURE__ */ jsx("span", { className: "opacity-30", children: "·" }),
          /* @__PURE__ */ jsx(Link, { href: "/confidentialite", className: "hover:text-white transition-colors", children: "Confidentialité" }),
          /* @__PURE__ */ jsx("span", { className: "opacity-30", children: "·" }),
          /* @__PURE__ */ jsx("span", { children: "Union des Comores" })
        ] })
      ] })
    ] }) })
  ] });
}
export {
  PublicLayout as P,
  SeoHead as S
};
