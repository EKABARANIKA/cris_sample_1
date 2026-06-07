import { jsxs, Fragment, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Sparkles, ArrowRight, Phone, Star, Check } from "lucide-react";
import { C as CTA } from "./CTA-Cnj0kaxr.js";
import { M as Marquee } from "./Marquee-BfikC64J.js";
import { R as Reveal } from "./Reveal-B-dleKDH.js";
import { l as getRelatedPrograms } from "./router-Ctw4h_ig.js";
import { S as SectionHeader } from "./Section-77_X62GH.js";
function ProgramTemplate({ program }) {
  const related = getRelatedPrograms(program.slug);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("div", { className: "container-app pt-6", children: /* @__PURE__ */ jsxs(
      Link,
      {
        to: "/programs",
        className: "inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors group",
        children: [
          /* @__PURE__ */ jsx(ArrowLeft, { className: "w-4 h-4 group-hover:-translate-x-1 transition-transform" }),
          " Back to Programs"
        ]
      }
    ) }),
    /* @__PURE__ */ jsxs("section", { className: "relative overflow-hidden bg-[var(--gradient-hero)] pt-8 pb-16 md:pt-12 md:pb-24 mt-4", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary/20 blur-3xl" }),
      /* @__PURE__ */ jsx("div", { className: "absolute -bottom-32 -left-24 w-96 h-96 rounded-full bg-accent/15 blur-3xl" }),
      /* @__PURE__ */ jsxs("div", { className: "container-app relative grid lg:grid-cols-2 gap-10 lg:gap-14 items-center", children: [
        /* @__PURE__ */ jsxs(Reveal, { direction: "left", className: "order-2 lg:order-1", children: [
          /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur text-primary text-xs font-semibold tracking-wider uppercase", children: [
            /* @__PURE__ */ jsx(Sparkles, { className: "w-3.5 h-3.5" }),
            " ",
            program.subtitle
          ] }),
          /* @__PURE__ */ jsxs("h1", { className: "mt-5 font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-[1.05]", children: [
            program.title.split(" ").slice(0, -1).join(" "),
            " ",
            /* @__PURE__ */ jsx("span", { className: "text-gradient", children: program.title.split(" ").slice(-1) })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "mt-5 text-base md:text-lg text-foreground/75 leading-relaxed", children: program.description }),
          /* @__PURE__ */ jsxs("div", { className: "mt-6 grid sm:grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxs("div", { className: "rounded-2xl bg-white/70 backdrop-blur p-4 border border-white", children: [
              /* @__PURE__ */ jsx("div", { className: "text-[11px] uppercase tracking-wider font-semibold text-primary", children: "Age Group" }),
              /* @__PURE__ */ jsx("div", { className: "mt-1 font-display font-bold text-lg", children: program.ageGroup })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "rounded-2xl bg-white/70 backdrop-blur p-4 border border-white", children: [
              /* @__PURE__ */ jsx("div", { className: "text-[11px] uppercase tracking-wider font-semibold text-accent", children: "Highlights" }),
              /* @__PURE__ */ jsxs("div", { className: "mt-1 font-display font-bold text-lg", children: [
                program.highlights.length,
                "+ Focus Areas"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "mt-6 flex flex-wrap gap-2", children: program.tags.map((t) => /* @__PURE__ */ jsx("span", { className: "text-xs px-3 py-1.5 rounded-full bg-white/80 backdrop-blur border border-white font-semibold text-foreground/80", children: t }, t)) }),
          /* @__PURE__ */ jsxs("div", { className: "mt-8 flex flex-wrap gap-3", children: [
            /* @__PURE__ */ jsxs(Link, { to: "/contact", className: "btn-primary hover:[transform:translateY(-2px)] hover:shadow-[var(--shadow-glow)]", children: [
              "Enquire Now ",
              /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4" })
            ] }),
            /* @__PURE__ */ jsxs(Link, { to: "/contact", className: "btn-outline hover:border-primary hover:text-primary", children: [
              /* @__PURE__ */ jsx(Phone, { className: "w-4 h-4" }),
              " Contact Us"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsx(Reveal, { direction: "right", className: "order-1 lg:order-2", children: /* @__PURE__ */ jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsx("div", { className: "absolute -inset-4 bg-[var(--gradient-primary)] opacity-20 blur-2xl rounded-[2rem]" }),
          /* @__PURE__ */ jsx("div", { className: "relative rounded-[2rem] overflow-hidden shadow-[var(--shadow-card)] border-4 border-white", children: /* @__PURE__ */ jsx(
            "img",
            {
              src: program.image,
              alt: program.title,
              loading: "eager",
              decoding: "async",
              fetchPriority: "high",
              className: "w-full h-full object-cover aspect-[4/3]"
            }
          ) }),
          /* @__PURE__ */ jsxs("div", { className: "hidden md:flex absolute -top-5 -right-5 items-center gap-2 bg-white rounded-2xl shadow-[var(--shadow-soft)] px-4 py-3", children: [
            Array.from({ length: 5 }).map((_, i) => /* @__PURE__ */ jsx(Star, { className: "w-4 h-4 fill-yellow-400 text-yellow-400" }, i)),
            /* @__PURE__ */ jsx("span", { className: "text-xs font-semibold ml-1", children: "5.0" })
          ] })
        ] }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "container-app py-20 md:py-24", children: [
      /* @__PURE__ */ jsx(
        SectionHeader,
        {
          eyebrow: "Why Choose This Program",
          title: /* @__PURE__ */ jsxs(Fragment, { children: [
            "Built for ",
            /* @__PURE__ */ jsx("span", { className: "text-gradient", children: "real progress" })
          ] }),
          subtitle: "Carefully designed features that make every class count."
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-5", children: program.benefits.map((b, i) => /* @__PURE__ */ jsx(Reveal, { direction: i % 2 === 0 ? "left" : "right", delay: i * 70, children: /* @__PURE__ */ jsxs("div", { className: "h-full bg-card rounded-3xl p-6 border border-border/60 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-card)] hover:-translate-y-1.5 transition-all duration-300", children: [
        /* @__PURE__ */ jsx("div", { className: "grid place-items-center w-12 h-12 rounded-2xl bg-[var(--gradient-primary)] text-white mb-4 shadow-md", children: /* @__PURE__ */ jsx(Check, { className: "w-6 h-6", strokeWidth: 2.5 }) }),
        /* @__PURE__ */ jsx("h3", { className: "font-display font-bold text-lg leading-tight", children: b }),
        /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground leading-relaxed", children: "A focused approach that helps your child build this skill with confidence." })
      ] }) }, b)) })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "bg-muted/40 py-20 md:py-24", children: /* @__PURE__ */ jsxs("div", { className: "container-app", children: [
      /* @__PURE__ */ jsx(
        SectionHeader,
        {
          eyebrow: "Learning Outcomes",
          title: /* @__PURE__ */ jsxs(Fragment, { children: [
            "What your child ",
            /* @__PURE__ */ jsx("span", { className: "text-gradient", children: "will achieve" })
          ] }),
          subtitle: "Tangible, measurable progress every parent can see."
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-5", children: program.outcomes.map((o, i) => /* @__PURE__ */ jsx(Reveal, { direction: "up", delay: i * 90, children: /* @__PURE__ */ jsxs("div", { className: "h-full bg-card rounded-3xl p-6 border border-border/60 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-card)] hover:-translate-y-1.5 transition-all duration-300 text-center", children: [
        /* @__PURE__ */ jsx("div", { className: "mx-auto grid place-items-center w-14 h-14 rounded-2xl bg-primary/10 text-primary mb-4", children: /* @__PURE__ */ jsx(Sparkles, { className: "w-7 h-7" }) }),
        /* @__PURE__ */ jsx("h3", { className: "font-display font-semibold text-base leading-snug", children: o })
      ] }) }, o)) }),
      /* @__PURE__ */ jsx(Reveal, { direction: "up", delay: 120, children: /* @__PURE__ */ jsxs("div", { className: "mt-10 rounded-[2rem] bg-card border border-border/60 shadow-[var(--shadow-soft)] p-7 md:p-10", children: [
        /* @__PURE__ */ jsx("h3", { className: "font-display font-bold text-xl md:text-2xl", children: "Course Highlights" }),
        /* @__PURE__ */ jsx("ul", { className: "mt-5 grid sm:grid-cols-2 gap-x-6 gap-y-3", children: program.highlights.map((h) => /* @__PURE__ */ jsxs("li", { className: "flex items-start gap-3 text-sm md:text-base", children: [
          /* @__PURE__ */ jsx("span", { className: "mt-0.5 grid place-items-center w-6 h-6 rounded-full bg-primary/10 text-primary shrink-0", children: /* @__PURE__ */ jsx(Check, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ jsx("span", { className: "text-foreground/85", children: h })
        ] }, h)) })
      ] }) })
    ] }) }),
    /* @__PURE__ */ jsxs("section", { className: "py-20 md:py-24 overflow-hidden", children: [
      /* @__PURE__ */ jsx("div", { className: "container-app", children: /* @__PURE__ */ jsx(
        SectionHeader,
        {
          eyebrow: "Explore More",
          title: /* @__PURE__ */ jsxs(Fragment, { children: [
            "Related ",
            /* @__PURE__ */ jsx("span", { className: "text-gradient", children: "Programs" })
          ] }),
          subtitle: "Discover other CRIS programs designed to grow with your child."
        }
      ) }),
      /* @__PURE__ */ jsx(Marquee, { speed: 50, children: related.map((r) => /* @__PURE__ */ jsxs(
        Link,
        {
          to: r.slug,
          className: "group block w-[280px] md:w-[320px] shrink-0 bg-card rounded-3xl overflow-hidden border border-border/60 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-card)] hover:-translate-y-1.5 transition-all duration-300",
          children: [
            /* @__PURE__ */ jsx("div", { className: "aspect-[4/3] overflow-hidden", children: /* @__PURE__ */ jsx("img", { src: r.image, alt: r.title, loading: "lazy", className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" }) }),
            /* @__PURE__ */ jsxs("div", { className: "p-5", children: [
              /* @__PURE__ */ jsx("div", { className: "text-[11px] uppercase tracking-wider font-semibold text-primary", children: r.subtitle }),
              /* @__PURE__ */ jsx("h3", { className: "mt-1 font-display font-bold text-lg leading-tight", children: r.title }),
              /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground line-clamp-2", children: r.short }),
              /* @__PURE__ */ jsxs("span", { className: "mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary", children: [
                "Learn More ",
                /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4 group-hover:translate-x-1 transition-transform" })
              ] })
            ] })
          ]
        },
        r.slug
      )) })
    ] }),
    /* @__PURE__ */ jsx(
      CTA,
      {
        title: "Ready to get started?",
        subtitle: "Talk to our team or book a friendly visit to the centre — we'd love to meet you."
      }
    )
  ] });
}
export {
  ProgramTemplate as P
};
