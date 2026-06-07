import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { X, Sparkles, Check, ArrowRight, Heart, Star, Handshake, GraduationCap, BookOpen, Pencil, Calculator, Cpu, ChevronRight, Palette, BookMarked, PenTool, Trophy, Award, Users, ShieldCheck } from "lucide-react";
import { k as kgImg, p as phonicsImg, h as handwritingImg, a as prewritingImg, b as abacusImg, r as roboticsImg } from "./router-Ctw4h_ig.js";
import { n as numbersImg } from "./numbers-D-2TjjNV.js";
import { S as SectionHeader } from "./Section-77_X62GH.js";
import { C as CTA } from "./CTA-Cnj0kaxr.js";
import { M as Marquee } from "./Marquee-BfikC64J.js";
import "@tanstack/react-query";
const heroImg = "/assets/hero-children-D8dbfhmS.jpg";
function CourseModal({ course, onClose }) {
  useEffect(() => {
    if (!course) return;
    const onEsc = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onEsc);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onEsc);
      document.body.style.overflow = prev;
    };
  }, [course, onClose]);
  if (!course) return null;
  return /* @__PURE__ */ jsx(
    "div",
    {
      className: "fixed inset-0 z-[100] grid place-items-center p-0 sm:p-6 md:p-8 bg-foreground/60 backdrop-blur-md animate-fade-in",
      onClick: onClose,
      role: "dialog",
      "aria-modal": "true",
      "aria-label": course.title,
      children: /* @__PURE__ */ jsxs(
        "div",
        {
          className: "relative w-full sm:max-w-5xl bg-card sm:rounded-3xl overflow-hidden shadow-[var(--shadow-card)] grid md:grid-cols-2 h-[100dvh] sm:h-auto sm:max-h-[90dvh] animate-modal-in",
          onClick: (e) => e.stopPropagation(),
          children: [
            /* @__PURE__ */ jsx(
              "button",
              {
                "aria-label": "Close",
                onClick: onClose,
                className: "absolute top-3 right-3 z-20 grid place-items-center w-10 h-10 rounded-full bg-white/95 text-foreground hover:bg-white shadow-[var(--shadow-soft)] transition hover:rotate-90 duration-300",
                children: /* @__PURE__ */ jsx(X, { className: "w-5 h-5" })
              }
            ),
            /* @__PURE__ */ jsxs("div", { className: "relative h-44 sm:h-64 md:h-auto overflow-hidden shrink-0", children: [
              /* @__PURE__ */ jsx(
                "img",
                {
                  src: course.image,
                  alt: course.title,
                  loading: "eager",
                  decoding: "async",
                  className: "absolute inset-0 w-full h-full object-cover"
                }
              ),
              /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-foreground/40 via-transparent" }),
              /* @__PURE__ */ jsxs("span", { className: "absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 text-primary text-xs font-semibold", children: [
                /* @__PURE__ */ jsx(Sparkles, { className: "w-3 h-3" }),
                " ",
                course.ageGroup
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex flex-col min-h-0 flex-1 md:max-h-[90dvh]", children: [
              /* @__PURE__ */ jsxs("div", { className: "overflow-y-auto p-5 sm:p-6 md:p-8 flex-1 min-h-0", children: [
                /* @__PURE__ */ jsx("h3", { className: "font-display font-bold text-2xl md:text-3xl leading-tight", children: course.title }),
                /* @__PURE__ */ jsx("p", { className: "mt-3 text-sm text-muted-foreground leading-relaxed", children: course.description }),
                /* @__PURE__ */ jsxs("div", { className: "mt-5", children: [
                  /* @__PURE__ */ jsx("h4", { className: "font-display font-semibold text-sm uppercase tracking-wider text-primary", children: "Benefits" }),
                  /* @__PURE__ */ jsx("ul", { className: "mt-2 space-y-1.5", children: course.benefits.map((b) => /* @__PURE__ */ jsxs("li", { className: "flex items-start gap-2 text-sm", children: [
                    /* @__PURE__ */ jsx(Check, { className: "w-4 h-4 mt-0.5 text-primary shrink-0" }),
                    /* @__PURE__ */ jsx("span", { children: b })
                  ] }, b)) })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "mt-5", children: [
                  /* @__PURE__ */ jsx("h4", { className: "font-display font-semibold text-sm uppercase tracking-wider text-accent", children: "Learning Outcomes" }),
                  /* @__PURE__ */ jsx("ul", { className: "mt-2 space-y-1.5", children: course.outcomes.map((o) => /* @__PURE__ */ jsxs("li", { className: "flex items-start gap-2 text-sm", children: [
                    /* @__PURE__ */ jsx(Check, { className: "w-4 h-4 mt-0.5 text-accent shrink-0" }),
                    /* @__PURE__ */ jsx("span", { children: o })
                  ] }, o)) })
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "shrink-0 border-t border-border/60 bg-card/95 backdrop-blur px-5 sm:px-6 md:px-8 py-4 flex flex-wrap gap-3 [padding-bottom:max(1rem,env(safe-area-inset-bottom))]", children: [
                /* @__PURE__ */ jsxs(Link, { to: "/contact", onClick: onClose, className: "btn-primary flex-1 justify-center hover:[transform:translateY(-2px)] hover:shadow-[var(--shadow-glow)]", children: [
                  "Enquire Now ",
                  /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4" })
                ] }),
                /* @__PURE__ */ jsx(Link, { to: course.href, onClick: onClose, className: "btn-outline flex-1 justify-center hover:border-primary hover:text-primary", children: "Learn More" })
              ] })
            ] })
          ]
        }
      )
    }
  );
}
const courses = [{
  title: "Kindergarten Tuition",
  short: "Personalised support for Pre-KG, LKG & UKG students.",
  image: kgImg,
  icon: GraduationCap,
  tags: ["Pre-KG", "LKG", "UKG"],
  ageGroup: "Ages 3 – 6",
  description: "Exclusive kindergarten tuition for Pre-KG, LKG and UKG students. Personalised, structured and joyful learning that builds school confidence and academic readiness.",
  benefits: ["Individual attention", "Homework support", "Concept clarity", "Confidence building", "Personalised learning plans"],
  outcomes: ["Strong alphabet & number sense", "Reading & writing readiness", "Improved school performance", "Joyful approach to learning"],
  href: "/programs/kindergarten-tuition"
}, {
  title: "Phonics Classes",
  short: "Letter sounds, blending & confident reading.",
  image: phonicsImg,
  icon: BookOpen,
  tags: ["English", "Tamil", "Hindi"],
  ageGroup: "Ages 4+",
  description: "Structured phonics training in English, Tamil and Hindi that turns letter sounds into fluent, confident reading.",
  benefits: ["Letter sound recognition", "Word blending", "Reading fluency", "Pronunciation improvement", "Vocabulary building"],
  outcomes: ["Independent reading", "Stronger pronunciation", "Improved listening skills", "Reading confidence"],
  href: "/programs/phonics"
}, {
  title: "Handwriting Classes",
  short: "Neat, fast and confident handwriting development.",
  image: handwritingImg,
  icon: Pencil,
  tags: ["Neatness", "Speed", "Confidence"],
  ageGroup: "Ages 5+",
  description: "A focused program to develop beautiful, neat and confident handwriting through personalised coaching and regular practice.",
  benefits: ["Personalised coaching", "Regular practice sheets", "Speed improvement drills", "Neatness training", "Individual monitoring"],
  outcomes: ["Improved writing speed", "Better presentation", "Enhanced confidence", "Cleaner handwriting"],
  href: "/programs/handwriting"
}, {
  title: "Pre-Writing Skills",
  short: "Grip, tracing and fine motor readiness for writing.",
  image: prewritingImg,
  icon: Sparkles,
  tags: ["Motor Skills", "Coordination"],
  ageGroup: "Ages 2.5 – 4",
  description: "Foundational pre-writing program that builds pencil grip, tracing skills, hand-eye coordination and fine motor strength — the building blocks of writing.",
  benefits: ["Correct pencil grip", "Tracing & pattern practice", "Fine motor development", "Hand-eye coordination", "Focus & attention"],
  outcomes: ["Ready for formal writing", "Better hand control", "Improved concentration", "Confident strokes"],
  href: "/programs/pre-writing"
}, {
  title: "Abacus Classes",
  short: "Mental math mastery through colourful abacus learning.",
  image: abacusImg,
  icon: Calculator,
  tags: ["Mental Math", "Focus", "Speed"],
  ageGroup: "Ages 5 – 12",
  description: "Build lightning-fast mental math, sharper concentration and number confidence through structured, level-based abacus training.",
  benefits: ["Strong mental calculation", "Improved concentration", "Memory enhancement", "Logical thinking", "Boosted academic confidence"],
  outcomes: ["Quick mental math", "Stronger focus & memory", "Better problem-solving", "Confident numerical skills"],
  href: "/programs/abacus"
}, {
  title: "AI & Robotics Classes",
  short: "STEM, coding & robotics for curious young innovators.",
  image: roboticsImg,
  icon: Cpu,
  tags: ["STEM", "Coding", "Robotics"],
  ageGroup: "Ages 6 – 12",
  description: "Hands-on AI, coding and robotics classes that spark curiosity, creativity and future-ready thinking through fun, age-appropriate projects.",
  benefits: ["Introduction to coding", "Hands-on robotics kits", "Computational thinking", "Creativity & innovation", "Teamwork & problem solving"],
  outcomes: ["Foundational coding skills", "Confidence with technology", "Logical & analytical thinking", "Excitement for STEM"],
  href: "/programs/ai-robotics"
}];
const partners = [{
  name: "IPA",
  tag: "Educational Partner",
  desc: "International curriculum collaboration for academic excellence.",
  color: "from-pink-400 to-rose-500"
}, {
  name: "IPA",
  tag: "Learning Partner",
  desc: "Co-designed programs that strengthen foundational skills.",
  color: "from-violet-500 to-fuchsia-500"
}, {
  name: "IPA",
  tag: "Skill Partner",
  desc: "Joint initiatives for future-ready learning experiences.",
  color: "from-amber-400 to-orange-500"
}];
const reasons = [{
  icon: Award,
  title: "Since 2009",
  desc: "15+ years of experience nurturing young learners."
}, {
  icon: GraduationCap,
  title: "Qualified Trainers",
  desc: "Experienced educators specialised in early learning."
}, {
  icon: Heart,
  title: "Personalised Learning",
  desc: "Individual attention for every single child."
}, {
  icon: Users,
  title: "Small Batch Sizes",
  desc: "Better interaction and stronger relationships."
}, {
  icon: BookOpen,
  title: "Structured Curriculum",
  desc: "Progress-based learning that builds confidence."
}, {
  icon: ShieldCheck,
  title: "Child-Friendly Space",
  desc: "A safe, supportive and joyful environment."
}];
const journey = [{
  icon: Palette,
  label: "Pre-Writing Skills",
  emoji: "🎨",
  color: "from-pink-400 to-rose-500"
}, {
  icon: BookMarked,
  label: "Phonics Learning",
  emoji: "🔤",
  color: "from-orange-400 to-amber-500"
}, {
  icon: BookOpen,
  label: "Reading Confidence",
  emoji: "📖",
  color: "from-yellow-400 to-orange-500"
}, {
  icon: PenTool,
  label: "Handwriting Development",
  emoji: "✍️",
  color: "from-emerald-400 to-teal-500"
}, {
  icon: Calculator,
  label: "Fun With Numbers",
  emoji: "🧮",
  color: "from-sky-400 to-blue-500"
}, {
  icon: Trophy,
  label: "School Readiness",
  emoji: "🎓",
  color: "from-violet-500 to-fuchsia-500"
}];
const stats = [{
  n: "15+",
  l: "Years of Experience"
}, {
  n: "1000+",
  l: "Students Guided"
}, {
  n: "4+",
  l: "Specialised Programs"
}, {
  n: "100%",
  l: "Child-Focused Learning"
}];
const testimonials = [{
  name: "Priya R.",
  role: "Parent of LKG Student",
  text: "My daughter blossomed at CRIS. Her reading and writing have improved tremendously and she actually loves going to class!"
}, {
  name: "Karthik S.",
  role: "Parent of UKG Student",
  text: "The personalised attention is unmatched. The teachers truly care about every child's progress."
}, {
  name: "Lakshmi M.",
  role: "Parent of Pre-KG Student",
  text: "A warm, safe and inspiring place. My son's confidence has grown so much since joining CRIS."
}];
function Home() {
  const [active, setActive] = useState(null);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs("section", { className: "relative overflow-hidden bg-[var(--gradient-hero)] pt-10 pb-16 md:pt-16 md:pb-24", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute -top-32 -right-24 w-[28rem] h-[28rem] rounded-full bg-primary/25 blur-3xl" }),
      /* @__PURE__ */ jsx("div", { className: "absolute -bottom-32 -left-24 w-[28rem] h-[28rem] rounded-full bg-accent/20 blur-3xl" }),
      /* @__PURE__ */ jsxs("div", { className: "container-app relative grid lg:grid-cols-2 gap-12 items-center", children: [
        /* @__PURE__ */ jsxs("div", { className: "animate-fade-up", children: [
          /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur text-primary text-xs font-semibold tracking-wider uppercase", children: [
            /* @__PURE__ */ jsx(Sparkles, { className: "w-3.5 h-3.5" }),
            " Trusted Since 2009"
          ] }),
          /* @__PURE__ */ jsxs("h1", { className: "mt-5 font-display font-bold text-4xl md:text-6xl lg:text-7xl leading-[1.02] text-foreground", children: [
            "Empowering ",
            /* @__PURE__ */ jsx("span", { className: "text-gradient", children: "Young Minds" }),
            " Through Early Learning"
          ] }),
          /* @__PURE__ */ jsx("p", { className: "mt-6 text-base md:text-lg text-foreground/70 leading-relaxed max-w-xl", children: "Kindergarten tuition, phonics training, handwriting development and foundational learning programs designed to build confidence and academic success." }),
          /* @__PURE__ */ jsxs("div", { className: "mt-8 flex flex-wrap gap-3", children: [
            /* @__PURE__ */ jsxs(Link, { to: "/contact", className: "btn-primary hover:[transform:translateY(-2px)] hover:shadow-[var(--shadow-glow)]", children: [
              "Enroll Now ",
              /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4" })
            ] }),
            /* @__PURE__ */ jsx(Link, { to: "/programs", className: "btn-outline hover:border-primary hover:text-primary", children: "Explore Programs" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "mt-10 grid grid-cols-3 gap-4 max-w-md", children: stats.slice(0, 3).map((s) => /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("div", { className: "font-display font-bold text-2xl md:text-3xl text-primary", children: s.n }),
            /* @__PURE__ */ jsx("div", { className: "text-xs text-muted-foreground mt-1", children: s.l })
          ] }, s.l)) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "relative animate-fade-in", children: [
          /* @__PURE__ */ jsx("div", { className: "absolute -inset-4 bg-[var(--gradient-primary)] opacity-20 blur-2xl rounded-[2rem]" }),
          /* @__PURE__ */ jsx("div", { className: "relative rounded-[2rem] overflow-hidden shadow-[var(--shadow-card)] border-4 border-white", children: /* @__PURE__ */ jsx("img", { src: heroImg, alt: "Happy children learning at CRIS Learning Centre", width: 1600, height: 1100, fetchPriority: "high", decoding: "async", className: "w-full h-auto" }) }),
          /* @__PURE__ */ jsxs("div", { className: "hidden md:flex absolute -bottom-6 -left-6 items-center gap-3 bg-white rounded-2xl shadow-[var(--shadow-soft)] px-5 py-4 animate-float", children: [
            /* @__PURE__ */ jsx("div", { className: "grid place-items-center w-11 h-11 rounded-xl bg-primary/10 text-primary", children: /* @__PURE__ */ jsx(Heart, { className: "w-5 h-5" }) }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("div", { className: "font-display font-semibold text-sm", children: "1000+ Happy Families" }),
              /* @__PURE__ */ jsx("div", { className: "text-xs text-muted-foreground", children: "Trusted across Chennai" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "hidden md:flex absolute -top-6 -right-6 items-center gap-2 bg-white rounded-2xl shadow-[var(--shadow-soft)] px-4 py-3", children: [
            Array.from({
              length: 5
            }).map((_, i) => /* @__PURE__ */ jsx(Star, { className: "w-4 h-4 fill-yellow-400 text-yellow-400" }, i)),
            /* @__PURE__ */ jsx("span", { className: "text-xs font-semibold ml-1", children: "5.0" })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "container-app py-20 md:py-28", children: /* @__PURE__ */ jsxs("div", { className: "grid lg:grid-cols-2 gap-12 items-center", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("span", { className: "inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-xs font-semibold tracking-wider uppercase", children: "About CRIS" }),
        /* @__PURE__ */ jsxs("h2", { className: "mt-4 font-display font-bold text-3xl md:text-5xl leading-tight", children: [
          "A premium early learning centre in ",
          /* @__PURE__ */ jsx("span", { className: "text-gradient", children: "Santhoshpuram" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "mt-5 text-muted-foreground leading-relaxed", children: "Established in 2009, CRIS Learning Centre has been dedicated to helping young learners build strong educational foundations through personalised and engaging learning experiences." }),
        /* @__PURE__ */ jsx("p", { className: "mt-3 text-muted-foreground leading-relaxed", children: "From their very first tracing exercise to confident reading and writing, we walk every step with your child — with small batches, qualified trainers, and a curriculum that grows with them." }),
        /* @__PURE__ */ jsxs(Link, { to: "/about", className: "mt-7 inline-flex items-center gap-2 font-display font-semibold text-primary group", children: [
          "Learn More ",
          /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4 group-hover:translate-x-1 transition-transform" })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 gap-4", children: [kgImg, phonicsImg, numbersImg, handwritingImg].map((img, i) => /* @__PURE__ */ jsx("div", { className: `rounded-3xl overflow-hidden shadow-[var(--shadow-soft)] ${i % 2 ? "translate-y-8" : ""}`, children: /* @__PURE__ */ jsx("img", { src: img, alt: "", loading: "lazy", className: "w-full h-full object-cover aspect-[4/5]" }) }, i)) })
    ] }) }),
    /* @__PURE__ */ jsxs("section", { className: "container-app py-20 md:py-24", children: [
      /* @__PURE__ */ jsx(SectionHeader, { eyebrow: "Collaborations", title: /* @__PURE__ */ jsxs(Fragment, { children: [
        "Our ",
        /* @__PURE__ */ jsx("span", { className: "text-gradient", children: "Academic Partners" })
      ] }), subtitle: "Collaborating with leading educational organizations to deliver high-quality learning experiences." }),
      /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-3 gap-6 md:gap-8", children: partners.map((p, i) => /* @__PURE__ */ jsxs("div", { className: "group relative overflow-hidden rounded-3xl bg-card border border-border/60 p-7 md:p-8 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-card)] hover:-translate-y-1.5 transition-all duration-300 animate-fade-up", style: {
        animationDelay: `${i * 120}ms`
      }, children: [
        /* @__PURE__ */ jsx("div", { className: `absolute -top-16 -right-16 w-44 h-44 rounded-full bg-gradient-to-br ${p.color} opacity-15 group-hover:opacity-30 blur-2xl transition-opacity` }),
        /* @__PURE__ */ jsx("div", { className: `relative grid place-items-center w-20 h-20 rounded-2xl bg-gradient-to-br ${p.color} text-white shadow-lg`, children: /* @__PURE__ */ jsx(Handshake, { className: "w-9 h-9" }) }),
        /* @__PURE__ */ jsxs("div", { className: "relative mt-6", children: [
          /* @__PURE__ */ jsx("span", { className: "text-[11px] uppercase tracking-wider font-semibold text-primary", children: p.tag }),
          /* @__PURE__ */ jsx("h3", { className: "mt-1 font-display font-bold text-2xl", children: p.name }),
          /* @__PURE__ */ jsx("p", { className: "mt-3 text-sm text-muted-foreground leading-relaxed", children: p.desc })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "relative mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground group-hover:text-primary transition-colors", children: [
          "Logo Coming Soon ",
          /* @__PURE__ */ jsx(Sparkles, { className: "w-3.5 h-3.5" })
        ] })
      ] }, i)) })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "bg-muted/40 py-20 md:py-28", children: /* @__PURE__ */ jsxs("div", { className: "container-app", children: [
      /* @__PURE__ */ jsx(SectionHeader, { eyebrow: "What We Offer", title: /* @__PURE__ */ jsxs(Fragment, { children: [
        "Courses We ",
        /* @__PURE__ */ jsx("span", { className: "text-gradient", children: "Offer" })
      ] }), subtitle: "Tap any card to see details, benefits and learning outcomes." }),
      /* @__PURE__ */ jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-6", children: courses.map((c, i) => /* @__PURE__ */ jsxs("button", { onClick: () => setActive(c), style: {
        animationDelay: `${i * 80}ms`
      }, className: "course-card text-left group relative bg-card rounded-3xl overflow-hidden shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.02] border border-border/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary animate-fade-up cursor-pointer", children: [
        /* @__PURE__ */ jsx("div", { className: "aspect-[4/3] overflow-hidden", children: /* @__PURE__ */ jsx("img", { src: c.image, alt: c.title, loading: "lazy", className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" }) }),
        /* @__PURE__ */ jsxs("div", { className: "p-6 relative z-[1]", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-3", children: [
            /* @__PURE__ */ jsx("div", { className: "grid place-items-center w-10 h-10 rounded-xl bg-primary/10 text-primary group-hover:bg-white/25 group-hover:text-white transition-colors", children: /* @__PURE__ */ jsx(c.icon, { className: "w-5 h-5" }) }),
            /* @__PURE__ */ jsx("h3", { className: "font-display font-bold text-xl group-hover:text-white transition-colors", children: c.title })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground leading-relaxed group-hover:text-white/90 transition-colors", children: c.short }),
          /* @__PURE__ */ jsx("div", { className: "mt-4 flex flex-wrap gap-1.5", children: c.tags.map((t) => /* @__PURE__ */ jsx("span", { className: "text-[11px] px-2.5 py-1 rounded-full bg-secondary/60 text-secondary-foreground font-medium group-hover:bg-white/20 group-hover:text-white transition-colors", children: t }, t)) }),
          /* @__PURE__ */ jsxs("span", { className: "mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:text-white transition-colors", children: [
            "View Details ",
            /* @__PURE__ */ jsx(ChevronRight, { className: "w-4 h-4 group-hover:translate-x-1 transition-transform" })
          ] })
        ] })
      ] }, c.title)) })
    ] }) }),
    /* @__PURE__ */ jsxs("section", { className: "container-app py-20 md:py-28", children: [
      /* @__PURE__ */ jsx(SectionHeader, { eyebrow: "The CRIS Pathway", title: /* @__PURE__ */ jsxs(Fragment, { children: [
        "Your Child's ",
        /* @__PURE__ */ jsx("span", { className: "text-gradient", children: "Learning Journey" })
      ] }), subtitle: "A structured pathway from first learning experiences to school readiness." }),
      /* @__PURE__ */ jsxs("div", { className: "hidden md:block relative", children: [
        /* @__PURE__ */ jsxs("svg", { className: "absolute left-0 right-0 top-[3rem] w-full h-6 pointer-events-none -z-0", viewBox: "0 0 1200 24", preserveAspectRatio: "none", "aria-hidden": "true", children: [
          /* @__PURE__ */ jsx("path", { d: "M 40 12 Q 240 -12, 440 12 T 840 12 T 1160 12", stroke: "url(#journeyGrad)", strokeWidth: "3", strokeDasharray: "6 10", fill: "none", strokeLinecap: "round", className: "animate-[fade-in_1s_ease-out]" }),
          /* @__PURE__ */ jsx("defs", { children: /* @__PURE__ */ jsxs("linearGradient", { id: "journeyGrad", x1: "0", x2: "1", children: [
            /* @__PURE__ */ jsx("stop", { offset: "0%", stopColor: "#fb7185" }),
            /* @__PURE__ */ jsx("stop", { offset: "50%", stopColor: "#f59e0b" }),
            /* @__PURE__ */ jsx("stop", { offset: "100%", stopColor: "#a855f7" })
          ] }) })
        ] }),
        /* @__PURE__ */ jsx("ol", { className: "relative grid grid-cols-3 lg:grid-cols-6 gap-x-3 gap-y-10", children: journey.map((step, i) => /* @__PURE__ */ jsxs("li", { className: "group flex flex-col items-center text-center animate-fade-up", style: {
          animationDelay: `${i * 120}ms`
        }, children: [
          /* @__PURE__ */ jsxs("div", { className: `relative w-24 h-24 rounded-full bg-gradient-to-br ${step.color} grid place-items-center text-white shadow-xl ring-4 ring-background group-hover:scale-110 transition-transform duration-300`, children: [
            /* @__PURE__ */ jsx(step.icon, { className: "w-10 h-10", strokeWidth: 2.2 }),
            /* @__PURE__ */ jsx("span", { className: "absolute -top-1 -right-1 w-8 h-8 rounded-full bg-white text-foreground font-display font-bold text-sm grid place-items-center shadow-lg border-2 border-background", children: i + 1 })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "mt-5 font-display font-semibold text-sm md:text-[15px] leading-tight max-w-[10rem]", children: step.label })
        ] }, step.label)) })
      ] }),
      /* @__PURE__ */ jsxs("ol", { className: "md:hidden relative max-w-sm mx-auto", children: [
        /* @__PURE__ */ jsx("span", { className: "absolute left-[2.75rem] top-4 bottom-4 w-[3px] bg-gradient-to-b from-rose-400 via-amber-400 to-violet-500 rounded-full", "aria-hidden": "true" }),
        journey.map((step, i) => /* @__PURE__ */ jsxs("li", { className: "relative flex items-center gap-5 py-4 animate-fade-up", style: {
          animationDelay: `${i * 100}ms`
        }, children: [
          /* @__PURE__ */ jsxs("div", { className: `relative shrink-0 w-[5.5rem] h-[5.5rem] rounded-full bg-gradient-to-br ${step.color} grid place-items-center text-white shadow-xl ring-4 ring-background`, children: [
            /* @__PURE__ */ jsx(step.icon, { className: "w-8 h-8", strokeWidth: 2.2 }),
            /* @__PURE__ */ jsx("span", { className: "absolute -top-1 -right-1 w-7 h-7 rounded-full bg-white text-foreground font-display font-bold text-xs grid place-items-center shadow-lg border-2 border-background", children: i + 1 })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "font-display font-semibold text-base leading-tight", children: step.label })
        ] }, step.label))
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "bg-[var(--gradient-hero)] py-20 md:py-28 overflow-hidden", children: [
      /* @__PURE__ */ jsx("div", { className: "container-app", children: /* @__PURE__ */ jsx(SectionHeader, { eyebrow: "Why Parents Choose Us", title: /* @__PURE__ */ jsxs(Fragment, { children: [
        "Why families trust ",
        /* @__PURE__ */ jsx("span", { className: "text-gradient", children: "CRIS" })
      ] }), subtitle: "Hover the cards to pause. Six reasons parents across Chennai choose CRIS." }) }),
      /* @__PURE__ */ jsx(Marquee, { speed: 45, children: reasons.map((r) => /* @__PURE__ */ jsxs("div", { className: "w-[280px] md:w-[320px] shrink-0 bg-white/40 backdrop-blur-xl rounded-3xl p-7 border border-white/60 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-card)] hover:-translate-y-1 transition", children: [
        /* @__PURE__ */ jsx("div", { className: "grid place-items-center w-12 h-12 rounded-2xl bg-[var(--gradient-primary)] text-white mb-4", children: /* @__PURE__ */ jsx(r.icon, { className: "w-6 h-6" }) }),
        /* @__PURE__ */ jsx("h3", { className: "font-display font-bold text-lg", children: r.title }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mt-2 leading-relaxed", children: r.desc })
      ] }, r.title)) })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "container-app py-20", children: /* @__PURE__ */ jsx("div", { className: "rounded-[2rem] bg-card border border-border shadow-[var(--shadow-soft)] p-10 md:p-14 grid grid-cols-2 md:grid-cols-4 gap-8", children: stats.map((s) => /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
      /* @__PURE__ */ jsx("div", { className: "font-display font-bold text-4xl md:text-5xl text-gradient", children: s.n }),
      /* @__PURE__ */ jsx("div", { className: "mt-2 text-sm text-muted-foreground", children: s.l })
    ] }, s.l)) }) }),
    /* @__PURE__ */ jsxs("section", { className: "container-app py-20", children: [
      /* @__PURE__ */ jsx(SectionHeader, { eyebrow: "Parent Stories", title: /* @__PURE__ */ jsxs(Fragment, { children: [
        "Loved by ",
        /* @__PURE__ */ jsx("span", { className: "text-gradient", children: "families" })
      ] }), subtitle: "Real reviews from parents whose children have grown with us." }),
      /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-3 gap-6", children: testimonials.map((t) => /* @__PURE__ */ jsxs("figure", { className: "bg-card rounded-3xl p-7 shadow-[var(--shadow-soft)] border border-border/50", children: [
        /* @__PURE__ */ jsx("div", { className: "flex gap-1 mb-3", children: Array.from({
          length: 5
        }).map((_, i) => /* @__PURE__ */ jsx(Star, { className: "w-4 h-4 fill-yellow-400 text-yellow-400" }, i)) }),
        /* @__PURE__ */ jsxs("blockquote", { className: "text-foreground/85 leading-relaxed", children: [
          '"',
          t.text,
          '"'
        ] }),
        /* @__PURE__ */ jsxs("figcaption", { className: "mt-5 flex items-center gap-3", children: [
          /* @__PURE__ */ jsx("div", { className: "grid place-items-center w-11 h-11 rounded-full bg-[var(--gradient-primary)] text-white font-display font-bold", children: t.name[0] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("div", { className: "font-display font-semibold text-sm", children: t.name }),
            /* @__PURE__ */ jsx("div", { className: "text-xs text-muted-foreground", children: t.role })
          ] })
        ] })
      ] }, t.name)) })
    ] }),
    /* @__PURE__ */ jsx(CTA, {}),
    /* @__PURE__ */ jsx(CourseModal, { course: active, onClose: () => setActive(null) })
  ] });
}
export {
  Home as component
};
