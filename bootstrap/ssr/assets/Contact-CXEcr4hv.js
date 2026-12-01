import { jsxs, jsx } from "react/jsx-runtime";
import { P as PublicLayout, S as SeoHead } from "./PublicLayout-CQb5nNo3.js";
import { useForm } from "@inertiajs/react";
import "react";
import "framer-motion";
function FormulaireContact({ membres }) {
  const { data, setData, post, processing, errors, wasSuccessful, reset } = useForm({
    website: "",
    nom: "",
    email: "",
    cabinet_member_id: "",
    objet: "",
    message: ""
  });
  function handleSubmit(e) {
    e.preventDefault();
    post(route("contact.store"), {
      preserveScroll: true,
      onSuccess: () => reset()
    });
  }
  if (wasSuccessful) {
    return /* @__PURE__ */ jsxs("div", { className: "bg-vert/10 border border-vert/30 rounded-[18px] p-8 text-center", children: [
      /* @__PURE__ */ jsx("div", { className: "w-14 h-14 rounded-full bg-vert/20 flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsx("svg", { className: "w-7 h-7 text-vert", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", children: /* @__PURE__ */ jsx("polyline", { points: "20 6 9 17 4 12" }) }) }),
      /* @__PURE__ */ jsx("h3", { className: "font-serif text-xl text-bleu-nuit mb-2", children: "Message envoyé" }),
      /* @__PURE__ */ jsx("p", { className: "text-gris text-sm", children: "Votre message a bien été reçu. Nous vous répondrons dans les meilleurs délais." }),
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => reset(),
          className: "btn-outline mt-5",
          children: "Nouveau message"
        }
      )
    ] });
  }
  return /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", children: [
    /* @__PURE__ */ jsx("div", { style: { position: "absolute", left: "-9999px", top: 0 }, "aria-hidden": "true", children: /* @__PURE__ */ jsx(
      "input",
      {
        type: "text",
        name: "website",
        value: data.website,
        onChange: (e) => setData("website", e.target.value),
        tabIndex: -1,
        autoComplete: "off"
      }
    ) }),
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-5", children: [
      /* @__PURE__ */ jsx(Field, { label: "Nom complet", required: true, error: errors.nom, children: /* @__PURE__ */ jsx(
        "input",
        {
          type: "text",
          value: data.nom,
          onChange: (e) => setData("nom", e.target.value),
          className: inputClass(errors.nom),
          placeholder: "Votre nom"
        }
      ) }),
      /* @__PURE__ */ jsx(Field, { label: "Adresse e-mail", required: true, error: errors.email, children: /* @__PURE__ */ jsx(
        "input",
        {
          type: "email",
          value: data.email,
          onChange: (e) => setData("email", e.target.value),
          className: inputClass(errors.email),
          placeholder: "vous@exemple.com"
        }
      ) })
    ] }),
    /* @__PURE__ */ jsx(Field, { label: "Destinataire", error: errors.cabinet_member_id, children: /* @__PURE__ */ jsxs(
      "select",
      {
        value: data.cabinet_member_id,
        onChange: (e) => setData("cabinet_member_id", e.target.value),
        className: inputClass(errors.cabinet_member_id),
        children: [
          /* @__PURE__ */ jsx("option", { value: "", children: "Gouvernorat (général)" }),
          (membres || []).map((m) => /* @__PURE__ */ jsxs("option", { value: m.id, children: [
            m.nom,
            " — ",
            m.role
          ] }, m.id))
        ]
      }
    ) }),
    /* @__PURE__ */ jsx(Field, { label: "Objet", required: true, error: errors.objet, children: /* @__PURE__ */ jsx(
      "input",
      {
        type: "text",
        value: data.objet,
        onChange: (e) => setData("objet", e.target.value),
        className: inputClass(errors.objet),
        placeholder: "Sujet de votre message"
      }
    ) }),
    /* @__PURE__ */ jsx(Field, { label: "Message", required: true, error: errors.message, children: /* @__PURE__ */ jsx(
      "textarea",
      {
        value: data.message,
        onChange: (e) => setData("message", e.target.value),
        rows: 6,
        className: inputClass(errors.message) + " resize-none",
        placeholder: "Votre message..."
      }
    ) }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx("button", { type: "submit", className: "btn-or", disabled: processing, children: processing ? "Envoi…" : "Envoyer →" }) })
  ] });
}
function inputClass(error) {
  return `form-input rounded-[12px] text-sm w-full focus:ring-azur focus:border-azur ${error ? "border-red-400" : "border-ligne"}`;
}
function Field({ label, required, error, children }) {
  return /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsxs("label", { className: "font-label text-xs uppercase tracking-wider text-bleu-nuit/70 font-semibold mb-1.5 block", children: [
      label,
      required && /* @__PURE__ */ jsx("span", { className: "text-or ml-0.5", children: "*" })
    ] }),
    children,
    error && /* @__PURE__ */ jsx("p", { className: "text-red-500 text-xs mt-1", children: error })
  ] });
}
function Contact({ membres }) {
  return /* @__PURE__ */ jsxs(PublicLayout, { children: [
    /* @__PURE__ */ jsx(
      SeoHead,
      {
        title: "Contact — Ngazidja",
        description: "Contactez le Gouvernorat de l'Île Autonome de Ngazidja ou un membre du cabinet."
      }
    ),
    /* @__PURE__ */ jsx("section", { className: "bg-gradient-to-br from-bleu-nuit to-bleu-ng text-white py-16", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "Nous contacter" }),
      /* @__PURE__ */ jsx("h1", { className: "font-serif text-4xl sm:text-5xl font-semibold mt-1", children: "Contact" }),
      /* @__PURE__ */ jsx("p", { className: "text-[#d4e3f4] mt-3 max-w-xl", children: "Adressez votre message au Gouvernorat ou directement à un membre du cabinet." })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "py-16", children: /* @__PURE__ */ jsx("div", { className: "wrap", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-12", children: [
      /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h2", { className: "eyebrow mb-3", children: "Adresse" }),
          /* @__PURE__ */ jsxs("address", { className: "not-italic text-sm text-bleu-nuit/80 leading-relaxed", children: [
            "Palais du Gouvernorat",
            /* @__PURE__ */ jsx("br", {}),
            "Mrodjuu, Moroni",
            /* @__PURE__ */ jsx("br", {}),
            "Ngazidja — Union des Comores"
          ] })
        ] }),
        (membres || []).length > 0 && /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h2", { className: "eyebrow mb-3", children: "Cabinet" }),
          /* @__PURE__ */ jsx("ul", { className: "space-y-3", children: membres.slice(0, 5).map((m) => /* @__PURE__ */ jsxs("li", { className: "text-sm", children: [
            /* @__PURE__ */ jsx("p", { className: "font-semibold text-bleu-nuit", children: m.nom }),
            /* @__PURE__ */ jsx("p", { className: "text-gris text-xs", children: m.role }),
            m.email && /* @__PURE__ */ jsx("a", { href: `mailto:${m.email}`, className: "text-azur hover:underline text-xs", children: m.email })
          ] }, m.id)) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "lg:col-span-2 bg-white border border-ligne rounded-[18px] p-8 shadow-soft", children: [
        /* @__PURE__ */ jsx("h2", { className: "font-serif text-2xl font-semibold text-bleu-nuit mb-6", children: "Envoyer un message" }),
        /* @__PURE__ */ jsx(FormulaireContact, { membres })
      ] })
    ] }) }) })
  ] });
}
export {
  Contact as default
};
