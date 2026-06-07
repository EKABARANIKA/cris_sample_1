import { jsxs, Fragment, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { P as PageHero } from "./Section-77_X62GH.js";
import { C as CTA } from "./CTA-Cnj0kaxr.js";
import { R as Reveal } from "./Reveal-B-dleKDH.js";
import { ArrowRight } from "lucide-react";
import { c as programs } from "./router-Ctw4h_ig.js";
import "react";
import "@tanstack/react-query";
function Programs() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(PageHero, { eyebrow: "Programs", title: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Our ",
      /* @__PURE__ */ jsx("span", { className: "text-gradient", children: "Learning Programs" })
    ] }), subtitle: "Six premium programs designed to nurture confident, curious learners — from first scribbles to future-ready STEM thinking." }),
    /* @__PURE__ */ jsx("section", { className: "container-app py-20", children: /* @__PURE__ */ jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8", children: programs.map((p, i) => /* @__PURE__ */ jsx(Reveal, { direction: i % 2 === 0 ? "left" : "right", delay: i % 3 * 80, children: /* @__PURE__ */ jsxs(Link, { to: p.slug, className: "group block h-full relative overflow-hidden rounded-[2rem] bg-card shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-card)] border border-border/50 hover:-translate-y-2 transition-all duration-300", children: [
      /* @__PURE__ */ jsx("div", { className: "aspect-[16/11] overflow-hidden", children: /* @__PURE__ */ jsx("img", { src: p.image, alt: p.title, loading: "lazy", className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" }) }),
      /* @__PURE__ */ jsxs("div", { className: "p-6 md:p-7", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
          /* @__PURE__ */ jsx("div", { className: "grid place-items-center w-10 h-10 rounded-xl bg-primary/10 text-primary", children: /* @__PURE__ */ jsx(p.icon, { className: "w-5 h-5" }) }),
          /* @__PURE__ */ jsx("div", { className: "text-xs font-semibold uppercase tracking-wider text-primary", children: p.subtitle })
        ] }),
        /* @__PURE__ */ jsx("h3", { className: "mt-1 font-display font-bold text-2xl", children: p.title }),
        /* @__PURE__ */ jsx("p", { className: "mt-3 text-muted-foreground leading-relaxed text-sm", children: p.short }),
        /* @__PURE__ */ jsxs("span", { className: "mt-5 inline-flex items-center gap-1.5 font-display font-semibold text-primary", children: [
          "Learn More ",
          /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4 group-hover:translate-x-1 transition-transform" })
        ] })
      ] })
    ] }) }, p.slug)) }) }),
    /* @__PURE__ */ jsx(CTA, {})
  ] });
}
export {
  Programs as component
};
