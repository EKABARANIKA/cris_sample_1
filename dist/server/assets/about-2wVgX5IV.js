import { jsxs, Fragment, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { P as PageHero } from "./Section-77_X62GH.js";
import { C as CTA } from "./CTA-Cnj0kaxr.js";
import { M as Marquee } from "./Marquee-BfikC64J.js";
import { Award, GraduationCap, Heart, Users, BookOpen, ShieldCheck, ArrowRight } from "lucide-react";
import { p as phonicsImg } from "./router-Ctw4h_ig.js";
import "@tanstack/react-query";
import "react";
const trust = [{
  icon: Award,
  title: "15+ Years Experience",
  desc: "Over a decade of nurturing young learners with care."
}, {
  icon: GraduationCap,
  title: "Qualified Trainers",
  desc: "Trained educators who specialise in early childhood learning."
}, {
  icon: Heart,
  title: "Child-Centered Learning",
  desc: "Every plan is shaped around your child's unique pace."
}, {
  icon: Users,
  title: "Personalised Attention",
  desc: "Small batches mean every child is truly seen and heard."
}, {
  icon: BookOpen,
  title: "Strong Foundations",
  desc: "Structured curriculum that builds lifelong learning habits."
}, {
  icon: ShieldCheck,
  title: "Positive Environment",
  desc: "A safe, supportive and joyful space to grow."
}];
function About() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(PageHero, { eyebrow: "Our Story", title: /* @__PURE__ */ jsxs(Fragment, { children: [
      "About ",
      /* @__PURE__ */ jsx("span", { className: "text-gradient", children: "CRIS Learning Centre" })
    ] }), subtitle: "Building strong foundations for bright futures since 2009." }),
    /* @__PURE__ */ jsxs("section", { className: "container-app py-20 grid lg:grid-cols-2 gap-12 items-center", children: [
      /* @__PURE__ */ jsx("div", { className: "rounded-[2rem] overflow-hidden shadow-[var(--shadow-card)] border-4 border-white", children: /* @__PURE__ */ jsx("img", { src: phonicsImg, alt: "CRIS Learning Centre classroom", loading: "lazy", className: "w-full h-full object-cover" }) }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("span", { className: "inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wider uppercase", children: "Our Story" }),
        /* @__PURE__ */ jsx("h2", { className: "mt-4 font-display font-bold text-3xl md:text-4xl leading-tight", children: "A journey of nurturing young minds" }),
        /* @__PURE__ */ jsx("p", { className: "mt-5 text-muted-foreground leading-relaxed", children: "Established in 2009, CRIS Learning Centre has been helping children build confidence, academic readiness and strong learning habits through engaging educational programs." }),
        /* @__PURE__ */ jsx("p", { className: "mt-3 text-muted-foreground leading-relaxed", children: "What started as a small tuition initiative in Santhoshpuram has grown into a trusted premium early learning destination for families across Chennai — without ever losing the personal touch that defined us from day one." })
      ] })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "container-app py-10 grid md:grid-cols-2 gap-6", children: [{
      tag: "Our Mission",
      text: "To nurture confident learners through personalised and meaningful education that respects every child's unique pace and potential."
    }, {
      tag: "Our Vision",
      text: "To be a trusted learning centre that helps children achieve lifelong success — academically, socially and emotionally."
    }].map((b) => /* @__PURE__ */ jsxs("div", { className: "brand-hover-card rounded-3xl p-8 md:p-10 cursor-default", children: [
      /* @__PURE__ */ jsx("h3", { className: "font-display font-bold text-xl text-primary uppercase tracking-wider", children: b.tag }),
      /* @__PURE__ */ jsx("p", { className: "mt-4 font-display text-xl md:text-2xl leading-snug text-foreground/90", children: b.text })
    ] }, b.tag)) }),
    /* @__PURE__ */ jsxs("section", { className: "py-20 overflow-hidden", children: [
      /* @__PURE__ */ jsxs("div", { className: "container-app max-w-2xl text-center mb-12", children: [
        /* @__PURE__ */ jsx("span", { className: "inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-xs font-semibold tracking-wider uppercase", children: "Trust & Care" }),
        /* @__PURE__ */ jsxs("h2", { className: "mt-4 font-display font-bold text-3xl md:text-5xl leading-tight", children: [
          "Why parents ",
          /* @__PURE__ */ jsx("span", { className: "text-gradient", children: "trust us" })
        ] })
      ] }),
      /* @__PURE__ */ jsx(Marquee, { speed: 40, children: trust.map((t) => /* @__PURE__ */ jsxs("div", { className: "w-[280px] md:w-[320px] shrink-0 bg-white/60 backdrop-blur-xl rounded-3xl p-7 border border-white/70 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-card)] hover:-translate-y-1 transition", children: [
        /* @__PURE__ */ jsx("div", { className: "grid place-items-center w-12 h-12 rounded-2xl bg-[var(--gradient-primary)] text-white mb-4", children: /* @__PURE__ */ jsx(t.icon, { className: "w-6 h-6" }) }),
        /* @__PURE__ */ jsx("h3", { className: "font-display font-bold text-lg", children: t.title }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mt-2 leading-relaxed", children: t.desc })
      ] }, t.title)) }),
      /* @__PURE__ */ jsx("div", { className: "container-app text-center mt-12", children: /* @__PURE__ */ jsxs(Link, { to: "/programs", className: "btn-primary hover:[transform:translateY(-2px)] hover:shadow-[var(--shadow-glow)]", children: [
        "Explore Our Programs ",
        /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4" })
      ] }) })
    ] }),
    /* @__PURE__ */ jsx(CTA, {})
  ] });
}
export {
  About as component
};
