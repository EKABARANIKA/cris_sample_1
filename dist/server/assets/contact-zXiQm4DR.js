import { jsxs, Fragment, jsx } from "react/jsx-runtime";
import { useState } from "react";
import { z } from "zod";
import { P as PageHero } from "./Section-77_X62GH.js";
import { MapPin, Phone, Mail, CheckCircle2, Send } from "lucide-react";
const schema = z.object({
  parentName: z.string().trim().min(1, "Parent name is required").max(80),
  childName: z.string().trim().min(1, "Child name is required").max(80),
  age: z.string().trim().min(1, "Age is required").max(20),
  phone: z.string().trim().min(7, "Valid phone required").max(20).regex(/^[0-9+\-\s]+$/, "Numbers only"),
  program: z.string().min(1, "Please choose a program"),
  message: z.string().trim().max(800).optional()
});
const programs = ["Kindergarten Tuition", "Phonics Classes", "Handwriting Classes", "Pre-Writing Skills", "Abacus Classes", "AI & Robotics Classes", "Other"];
function Contact() {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});
  function onSubmit(e) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries());
    const result = schema.safeParse(data);
    if (!result.success) {
      const errs = {};
      result.error.issues.forEach((i) => {
        errs[i.path[0]] = i.message;
      });
      setErrors(errs);
      return;
    }
    setErrors({});
    setSent(true);
    e.currentTarget.reset();
  }
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(PageHero, { eyebrow: "Contact", title: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Get in ",
      /* @__PURE__ */ jsx("span", { className: "text-gradient", children: "touch" })
    ] }), subtitle: "We'd love to meet you and your child. Schedule a visit or send us a message." }),
    /* @__PURE__ */ jsx("section", { className: "container-app py-16 grid md:grid-cols-3 gap-5", children: [{
      icon: MapPin,
      title: "Visit Us",
      lines: ["Santhoshpuram", "Chennai, Tamil Nadu"]
    }, {
      icon: Phone,
      title: "Call Us",
      lines: ["+91 98842 07073", "+91 90434 80305"],
      hrefs: ["tel:9884207073", "tel:9043480305"]
    }, {
      icon: Mail,
      title: "Email Us",
      lines: ["crislearningcentre@gmail.com"],
      hrefs: ["mailto:crislearningcentre@gmail.com"]
    }].map((c) => /* @__PURE__ */ jsxs("div", { className: "brand-hover-card group rounded-3xl p-7 text-center", children: [
      /* @__PURE__ */ jsx("div", { className: "mx-auto grid place-items-center w-14 h-14 rounded-2xl bg-primary/10 text-primary group-hover:bg-white/20 group-hover:text-white transition-colors mb-4", children: /* @__PURE__ */ jsx(c.icon, { className: "w-6 h-6" }) }),
      /* @__PURE__ */ jsx("h3", { className: "font-display font-bold text-lg", children: c.title }),
      /* @__PURE__ */ jsx("div", { className: "mt-2 space-y-0.5", children: c.lines.map((l, i) => c.hrefs?.[i] ? /* @__PURE__ */ jsx("a", { href: c.hrefs[i], className: "block text-sm text-muted-foreground group-hover:text-white hover:underline break-words", children: l }, l) : /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground group-hover:text-white", children: l }, l)) })
    ] }, c.title)) }),
    /* @__PURE__ */ jsxs("section", { className: "container-app pb-20 grid lg:grid-cols-2 gap-10", children: [
      /* @__PURE__ */ jsxs("form", { onSubmit, className: "bg-card rounded-3xl p-8 md:p-10 border border-border/50 shadow-[var(--shadow-soft)]", children: [
        /* @__PURE__ */ jsx("h2", { className: "font-display font-bold text-2xl mb-2", children: "Schedule a Visit" }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mb-6", children: "Tell us about your child and we'll reach out within 24 hours." }),
        sent && /* @__PURE__ */ jsxs("div", { className: "mb-5 flex items-center gap-3 p-4 rounded-2xl bg-primary/10 text-primary", children: [
          /* @__PURE__ */ jsx(CheckCircle2, { className: "w-5 h-5" }),
          /* @__PURE__ */ jsx("span", { className: "text-sm font-medium", children: "Thank you! We'll be in touch shortly." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsx(Field, { label: "Parent Name", name: "parentName", error: errors.parentName }),
          /* @__PURE__ */ jsx(Field, { label: "Child Name", name: "childName", error: errors.childName }),
          /* @__PURE__ */ jsx(Field, { label: "Age", name: "age", error: errors.age }),
          /* @__PURE__ */ jsx(Field, { label: "Phone Number", name: "phone", type: "tel", error: errors.phone }),
          /* @__PURE__ */ jsxs("div", { className: "sm:col-span-2", children: [
            /* @__PURE__ */ jsx("label", { className: "block text-sm font-medium mb-1.5", children: "Program Interested In" }),
            /* @__PURE__ */ jsxs("select", { name: "program", className: "w-full px-4 py-3 rounded-2xl bg-background border border-input focus:outline-none focus:ring-2 focus:ring-ring", children: [
              /* @__PURE__ */ jsx("option", { value: "", children: "Select a program" }),
              programs.map((p) => /* @__PURE__ */ jsx("option", { value: p, children: p }, p))
            ] }),
            errors.program && /* @__PURE__ */ jsx("p", { className: "text-xs text-destructive mt-1", children: errors.program })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "sm:col-span-2", children: [
            /* @__PURE__ */ jsxs("label", { className: "block text-sm font-medium mb-1.5", children: [
              "Message ",
              /* @__PURE__ */ jsx("span", { className: "text-muted-foreground font-normal", children: "(optional)" })
            ] }),
            /* @__PURE__ */ jsx("textarea", { name: "message", rows: 4, maxLength: 800, className: "w-full px-4 py-3 rounded-2xl bg-background border border-input focus:outline-none focus:ring-2 focus:ring-ring resize-none" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("button", { type: "submit", className: "btn-primary w-full mt-6 hover:[transform:translateY(-2px)] hover:shadow-[var(--shadow-glow)]", children: [
          "Schedule A Visit ",
          /* @__PURE__ */ jsx(Send, { className: "w-4 h-4" })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "rounded-3xl overflow-hidden border border-border/50 shadow-[var(--shadow-soft)] min-h-[400px]", children: /* @__PURE__ */ jsx("iframe", { title: "CRIS Learning Centre Location", src: "https://www.google.com/maps?q=Santhoshpuram%20Chennai&output=embed", loading: "lazy", className: "w-full h-full min-h-[400px] border-0", referrerPolicy: "no-referrer-when-downgrade" }) })
    ] })
  ] });
}
function Field({
  label,
  name,
  type = "text",
  error
}) {
  return /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsx("label", { className: "block text-sm font-medium mb-1.5", children: label }),
    /* @__PURE__ */ jsx("input", { name, type, maxLength: 120, className: "w-full px-4 py-3 rounded-2xl bg-background border border-input focus:outline-none focus:ring-2 focus:ring-ring" }),
    error && /* @__PURE__ */ jsx("p", { className: "text-xs text-destructive mt-1", children: error })
  ] });
}
export {
  Contact as component
};
