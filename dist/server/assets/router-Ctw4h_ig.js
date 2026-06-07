import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { Link, createRootRouteWithContext, useRouter, Outlet, HeadContent, Scripts, createFileRoute, lazyRouteComponent, createRouter } from "@tanstack/react-router";
import { jsxs, jsx } from "react/jsx-runtime";
import { useState, useEffect, useRef } from "react";
import { X, Menu, Facebook, Instagram, Youtube, MapPin, Phone, Mail, GraduationCap, BookOpen, Pencil, Sparkles, Calculator, Cpu } from "lucide-react";
const appCss = "/assets/styles-Dm_ry4NH.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
const url$2 = "/__l5e/assets-v1/9342dc66-4fd9-4707-a6fd-7227b4493ee0/cris-logo.gif";
const logo = {
  url: url$2
};
const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/programs", label: "Programs" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact Us" }
];
function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = open ? "hidden" : prev;
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);
  return /* @__PURE__ */ jsxs(
    "header",
    {
      className: `sticky top-0 z-50 bg-white transition-shadow duration-300 ${scrolled ? "shadow-[0_4px_24px_-12px_rgba(124,58,237,0.18)]" : "shadow-[0_1px_0_0_rgba(0,0,0,0.04)]"}`,
      children: [
        /* @__PURE__ */ jsxs("div", { className: "container-app flex items-center justify-between py-3", children: [
          /* @__PURE__ */ jsx(Link, { to: "/", className: "flex items-center group", "aria-label": "CRIS Learning Centre — Home", children: /* @__PURE__ */ jsx(
            "img",
            {
              src: logo.url,
              alt: "CRIS Learning Centre",
              className: "h-14 md:h-16 w-auto object-contain group-hover:scale-[1.03] transition-transform"
            }
          ) }),
          /* @__PURE__ */ jsx("nav", { className: "hidden lg:flex items-center gap-1", children: links.map((l) => /* @__PURE__ */ jsx(
            Link,
            {
              to: l.to,
              className: "px-4 py-2 rounded-full text-sm font-medium text-foreground/80 hover:text-primary hover:bg-primary/5 transition-colors",
              activeProps: { className: "text-primary bg-primary/5" },
              activeOptions: { exact: l.to === "/" },
              children: l.label
            },
            l.to
          )) }),
          /* @__PURE__ */ jsx("div", { className: "hidden lg:block", children: /* @__PURE__ */ jsx(Link, { to: "/contact", className: "btn-primary hover:[transform:translateY(-2px)] hover:shadow-[var(--shadow-glow)]", children: "Enroll Now" }) }),
          /* @__PURE__ */ jsx(
            "button",
            {
              "aria-label": "Toggle menu",
              className: "lg:hidden p-2 rounded-xl hover:bg-muted",
              onClick: () => setOpen((v) => !v),
              children: open ? /* @__PURE__ */ jsx(X, { className: "w-6 h-6" }) : /* @__PURE__ */ jsx(Menu, { className: "w-6 h-6" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxs(
          "div",
          {
            className: `lg:hidden fixed inset-0 z-[60] ${open ? "pointer-events-auto" : "pointer-events-none"}`,
            "aria-hidden": !open,
            children: [
              /* @__PURE__ */ jsx(
                "div",
                {
                  onClick: () => setOpen(false),
                  className: `absolute inset-0 bg-foreground/50 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`
                }
              ),
              /* @__PURE__ */ jsxs(
                "aside",
                {
                  role: "dialog",
                  "aria-modal": "true",
                  "aria-label": "Mobile navigation",
                  className: `absolute top-0 right-0 h-full w-[82%] max-w-sm bg-white shadow-2xl flex flex-col transform transition-transform duration-300 ease-out will-change-transform ${open ? "translate-x-0" : "translate-x-full"}`,
                  children: [
                    /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between px-5 py-4 border-b border-border", children: [
                      /* @__PURE__ */ jsx("img", { src: logo.url, alt: "CRIS Learning Centre", className: "h-12 w-auto object-contain" }),
                      /* @__PURE__ */ jsx(
                        "button",
                        {
                          "aria-label": "Close menu",
                          onClick: () => setOpen(false),
                          className: "p-2 rounded-xl hover:bg-muted",
                          children: /* @__PURE__ */ jsx(X, { className: "w-6 h-6" })
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsx("nav", { className: "flex-1 overflow-y-auto px-4 py-5 flex flex-col gap-1", children: links.map((l) => /* @__PURE__ */ jsx(
                      Link,
                      {
                        to: l.to,
                        onClick: () => setOpen(false),
                        className: "px-4 py-3 rounded-xl text-base font-medium hover:bg-primary/5 hover:text-primary transition-colors",
                        activeProps: { className: "bg-primary/5 text-primary" },
                        activeOptions: { exact: l.to === "/" },
                        children: l.label
                      },
                      l.to
                    )) }),
                    /* @__PURE__ */ jsx("div", { className: "px-5 py-4 border-t border-border [padding-bottom:max(1rem,env(safe-area-inset-bottom))]", children: /* @__PURE__ */ jsx(Link, { to: "/contact", onClick: () => setOpen(false), className: "btn-primary w-full justify-center", children: "Enroll Now" }) })
                  ]
                }
              )
            ]
          }
        )
      ]
    }
  );
}
function Footer() {
  return /* @__PURE__ */ jsxs("footer", { className: "mt-24 bg-gradient-to-br from-foreground to-[oklch(0.22_0.04_300)] text-white/85", children: [
    /* @__PURE__ */ jsxs("div", { className: "container-app py-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("div", { className: "bg-white rounded-2xl p-3 inline-block mb-4 shadow-[var(--shadow-soft)]", children: /* @__PURE__ */ jsx("img", { src: logo.url, alt: "CRIS Learning Centre", className: "h-16 w-auto object-contain" }) }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-white/75 leading-relaxed", children: "Building strong foundations for bright futures through personalized early learning and tuition programs in Chennai since 2009." }),
        /* @__PURE__ */ jsx("div", { className: "flex gap-3 mt-5", children: [Facebook, Instagram, Youtube].map((Icon, i) => /* @__PURE__ */ jsx("a", { href: "#", "aria-label": "social", className: "grid place-items-center w-9 h-9 rounded-full bg-white/10 hover:bg-primary transition-colors", children: /* @__PURE__ */ jsx(Icon, { className: "w-4 h-4" }) }, i)) })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h4", { className: "font-display font-semibold text-white mb-4", children: "Quick Links" }),
        /* @__PURE__ */ jsx("ul", { className: "space-y-2 text-sm", children: [
          { to: "/", l: "Home" },
          { to: "/about", l: "About Us" },
          { to: "/programs", l: "Programs" },
          { to: "/gallery", l: "Gallery" },
          { to: "/contact", l: "Contact Us" }
        ].map((i) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: i.to, className: "hover:text-primary-soft transition-colors", children: i.l }) }, i.to)) })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h4", { className: "font-display font-semibold text-white mb-4", children: "Programs" }),
        /* @__PURE__ */ jsxs("ul", { className: "space-y-2 text-sm", children: [
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/programs/kindergarten-tuition", className: "hover:text-primary-soft", children: "Kindergarten Tuition" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/programs/phonics", className: "hover:text-primary-soft", children: "Phonics Classes" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/programs/handwriting", className: "hover:text-primary-soft", children: "Handwriting Classes" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/programs/pre-writing", className: "hover:text-primary-soft", children: "Pre-Writing Skills" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/programs/abacus", className: "hover:text-primary-soft", children: "Abacus Classes" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/programs/ai-robotics", className: "hover:text-primary-soft", children: "AI & Robotics" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h4", { className: "font-display font-semibold text-white mb-4", children: "Get in Touch" }),
        /* @__PURE__ */ jsxs("ul", { className: "space-y-3 text-sm", children: [
          /* @__PURE__ */ jsxs("li", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsx(MapPin, { className: "w-4 h-4 mt-0.5 text-primary-soft" }),
            " Santhoshpuram, Chennai"
          ] }),
          /* @__PURE__ */ jsxs("li", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsx(Phone, { className: "w-4 h-4 mt-0.5 text-primary-soft" }),
            /* @__PURE__ */ jsxs("span", { children: [
              /* @__PURE__ */ jsx("a", { href: "tel:9884207073", className: "hover:text-primary-soft block", children: "98842 07073" }),
              /* @__PURE__ */ jsx("a", { href: "tel:9043480305", className: "hover:text-primary-soft block", children: "90434 80305" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("li", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsx(Mail, { className: "w-4 h-4 mt-0.5 text-primary-soft" }),
            /* @__PURE__ */ jsx("a", { href: "mailto:crislearningcentre@gmail.com", className: "hover:text-primary-soft break-all", children: "crislearningcentre@gmail.com" })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "border-t border-white/10", children: /* @__PURE__ */ jsxs("div", { className: "container-app py-5 text-xs text-white/70 flex flex-wrap items-center justify-between gap-2", children: [
      /* @__PURE__ */ jsxs("p", { children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " CRIS Learning Centre. All rights reserved."
      ] }),
      /* @__PURE__ */ jsx("p", { children: "Building Strong Foundations For Bright Futures." })
    ] }) })
  ] });
}
const url$1 = "/__l5e/assets-v1/a0119e30-3041-4294-8b0e-a8229a296990/cursor-browsing.png";
const browsing = {
  url: url$1
};
const url = "/__l5e/assets-v1/54afde1d-0a9c-4493-ab74-69ab5dc94d6a/cursor-pointing.png";
const pointing = {
  url
};
const INTERACTIVE_SELECTOR = 'a, button, [role="button"], input, select, textarea, label, summary, [data-cursor="pointer"], .cursor-pointer';
function MascotCursor() {
  const ref = useRef(null);
  const imgBrowsing = useRef(null);
  const imgPointing = useRef(null);
  const pos = useRef({ x: -100, y: -100 });
  const target = useRef({ x: -100, y: -100 });
  const raf = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [pointer, setPointer] = useState(false);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, []);
  useEffect(() => {
    if (!enabled) return;
    let failed = 0;
    const onErr = () => {
      failed += 1;
      if (failed >= 1) setEnabled(false);
    };
    imgBrowsing.current = new Image();
    imgBrowsing.current.onerror = onErr;
    imgBrowsing.current.src = browsing.url;
    imgPointing.current = new Image();
    imgPointing.current.onerror = onErr;
    imgPointing.current.src = pointing.url;
    document.documentElement.classList.add("mascot-cursor-active");
    const onMove = (e) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
      if (!visible) setVisible(true);
      const el = e.target;
      const isInteractive = !!(el && el.closest && el.closest(INTERACTIVE_SELECTOR));
      setPointer((prev) => prev === isInteractive ? prev : isInteractive);
    };
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);
    const onDown = () => ref.current?.classList.add("is-down");
    const onUp = () => ref.current?.classList.remove("is-down");
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    const loop = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.22;
      pos.current.y += (target.current.y - pos.current.y) * 0.22;
      if (ref.current) {
        ref.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
      }
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
    return () => {
      document.documentElement.classList.remove("mascot-cursor-active");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [enabled, visible]);
  if (!enabled) return null;
  return /* @__PURE__ */ jsx(
    "div",
    {
      ref,
      "aria-hidden": "true",
      className: `mascot-cursor ${visible ? "is-visible" : ""} ${pointer ? "is-pointer" : ""}`,
      children: /* @__PURE__ */ jsxs("div", { className: "mascot-cursor__float", children: [
        /* @__PURE__ */ jsx("img", { src: browsing.url, alt: "", className: "mascot-cursor__img mascot-cursor__img--browsing", draggable: false }),
        /* @__PURE__ */ jsx("img", { src: pointing.url, alt: "", className: "mascot-cursor__img mascot-cursor__img--pointing", draggable: false })
      ] })
    }
  );
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-7xl font-bold text-foreground", children: "404" }),
    /* @__PURE__ */ jsx("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Page not found" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "The page you're looking for doesn't exist or has been moved." }),
    /* @__PURE__ */ jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Go home"
      }
    ) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-xl font-semibold tracking-tight text-foreground", children: "This page didn't load" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Something went wrong on our end. You can try refreshing or head back home." }),
    /* @__PURE__ */ jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        }
      )
    ] })
  ] }) });
}
const Route$d = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "CRIS Learning Centre — Early Learning & Tuition in Chennai" },
      { name: "description", content: "Premium kindergarten tuition, phonics, handwriting and early learning programs in Santhoshpuram, Chennai. Building strong foundations since 2009." },
      { name: "author", content: "CRIS Learning Centre" },
      { property: "og:title", content: "CRIS Learning Centre — Early Learning & Tuition in Chennai" },
      { property: "og:description", content: "Premium kindergarten tuition, phonics, handwriting and early learning programs in Santhoshpuram, Chennai. Building strong foundations since 2009." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@Lovable" },
      { name: "twitter:title", content: "CRIS Learning Centre — Early Learning & Tuition in Chennai" },
      { name: "twitter:description", content: "Premium kindergarten tuition, phonics, handwriting and early learning programs in Santhoshpuram, Chennai. Building strong foundations since 2009." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/327e241f-6fee-49ef-879a-bcf6beb0d363/id-preview-b5b02f1d--a6d6f6a4-24c8-44c5-8a8f-c3f5799bbeaf.lovable.app-1780569495346.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/327e241f-6fee-49ef-879a-bcf6beb0d363/id-preview-b5b02f1d--a6d6f6a4-24c8-44c5-8a8f-c3f5799bbeaf.lovable.app-1780569495346.png" }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "apple-touch-icon", href: "/favicon.png" }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$d.useRouteContext();
  return /* @__PURE__ */ jsxs(QueryClientProvider, { client: queryClient, children: [
    /* @__PURE__ */ jsxs("div", { className: "flex flex-col min-h-screen", children: [
      /* @__PURE__ */ jsx(Header, {}),
      /* @__PURE__ */ jsx("main", { className: "flex-1", children: /* @__PURE__ */ jsx(Outlet, {}) }),
      /* @__PURE__ */ jsx(Footer, {})
    ] }),
    /* @__PURE__ */ jsx(MascotCursor, {})
  ] });
}
const BASE_URL = "";
const Route$c = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const paths = [
          "/",
          "/about",
          "/programs",
          "/programs/kindergarten-tuition",
          "/programs/phonics",
          "/programs/handwriting",
          "/programs/early-learning",
          "/gallery",
          "/contact"
        ];
        const urls = paths.map((p) => `  <url><loc>${BASE_URL}${p}</loc><changefreq>weekly</changefreq></url>`).join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" }
        });
      }
    }
  }
});
const $$splitComponentImporter$b = () => import("./programs-BFsOu0JM.js");
const Route$b = createFileRoute("/programs")({
  component: lazyRouteComponent($$splitComponentImporter$b, "component")
});
const $$splitComponentImporter$a = () => import("./gallery-WfxPuAzM.js");
const Route$a = createFileRoute("/gallery")({
  head: () => ({
    meta: [{
      title: "Gallery — CRIS Learning Centre"
    }, {
      name: "description",
      content: "Glimpses of learning, joy and events at CRIS Learning Centre in Chennai."
    }, {
      property: "og:title",
      content: "CRIS Learning Centre Gallery"
    }, {
      property: "og:description",
      content: "Photos of our classrooms, activities and student moments."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$a, "component")
});
const $$splitComponentImporter$9 = () => import("./contact-zXiQm4DR.js");
const Route$9 = createFileRoute("/contact")({
  head: () => ({
    meta: [{
      title: "Contact CRIS Learning Centre — Santhoshpuram, Chennai"
    }, {
      name: "description",
      content: "Get in touch with CRIS Learning Centre. Call 9884207073 or 9043480305, email crislearningcentre@gmail.com or visit us in Santhoshpuram, Chennai."
    }, {
      property: "og:title",
      content: "Contact CRIS Learning Centre"
    }, {
      property: "og:description",
      content: "Schedule a visit, ask about programs or enroll your child today."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
const $$splitComponentImporter$8 = () => import("./about-2wVgX5IV.js");
const Route$8 = createFileRoute("/about")({
  head: () => ({
    meta: [{
      title: "About CRIS Learning Centre — Since 2009"
    }, {
      name: "description",
      content: "Learn about CRIS Learning Centre — our story, mission, vision and why parents in Chennai trust us with their children's early education."
    }, {
      property: "og:title",
      content: "About CRIS Learning Centre"
    }, {
      property: "og:description",
      content: "A premium early learning centre in Santhoshpuram, Chennai. Established 2009."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
const $$splitComponentImporter$7 = () => import("./index-De3JEE1j.js");
const Route$7 = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "CRIS Learning Centre — Early Learning & Tuition in Chennai"
    }, {
      name: "description",
      content: "Premium kindergarten tuition, phonics, handwriting & early learning programs in Santhoshpuram, Chennai. Building strong foundations since 2009."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const $$splitComponentImporter$6 = () => import("./programs.index-DndBhHgL.js");
const Route$6 = createFileRoute("/programs/")({
  head: () => ({
    meta: [{
      title: "Our Learning Programs — CRIS Learning Centre"
    }, {
      name: "description",
      content: "Kindergarten tuition, phonics, handwriting, pre-writing, abacus and AI & robotics programs for ages 2.5-12 in Chennai."
    }, {
      property: "og:title",
      content: "CRIS Learning Programs"
    }, {
      property: "og:description",
      content: "Building strong foundations through engaging learning experiences."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const kgImg = "/assets/kindergarten-DHDptfIO.jpg";
const phonicsImg = "/assets/phonics-BN4bkItx.jpg";
const handwritingImg = "/assets/handwriting-C_JhO-wN.jpg";
const prewritingImg = "/assets/prewriting-CvpD29bU.jpg";
const abacusImg = "/assets/abacus-BtgNu14n.jpg";
const roboticsImg = "/assets/ai-robotics-w7vEG-sC.jpg";
const programs = [
  {
    slug: "/programs/kindergarten-tuition",
    title: "Kindergarten Tuition",
    short: "Personalised support for Pre-KG, LKG & UKG students.",
    subtitle: "Pre-KG · LKG · UKG",
    description: "An exclusive tuition program for Pre-KG, LKG and UKG children. Personalised, structured and joyful learning that builds school confidence and academic readiness.",
    image: kgImg,
    icon: GraduationCap,
    ageGroup: "Ages 3 – 6",
    tags: ["Pre-KG", "LKG", "UKG", "Small Batches"],
    highlights: [
      "Pre-KG, LKG and UKG support",
      "Daily homework guidance",
      "Concept-based teaching",
      "Personalised learning plans",
      "Progress tracking & parent updates"
    ],
    benefits: [
      "Individual attention",
      "Homework support",
      "Concept clarity",
      "Confidence building",
      "Personalised learning plans"
    ],
    outcomes: [
      "Strong alphabet & number sense",
      "Reading & writing readiness",
      "Improved school performance",
      "Joyful approach to learning"
    ]
  },
  {
    slug: "/programs/phonics",
    title: "Phonics Classes",
    short: "Letter sounds, blending & confident reading.",
    subtitle: "English · Tamil · Hindi",
    description: "Structured phonics training in English, Tamil and Hindi that turns letter sounds into fluent, confident reading.",
    image: phonicsImg,
    icon: BookOpen,
    ageGroup: "Ages 4+",
    tags: ["English", "Tamil", "Hindi", "Weekly 2 Classes"],
    highlights: [
      "Beginner, intermediate & advanced levels",
      "Three-language phonics expertise",
      "Sound-blending workshops",
      "Reading fluency drills",
      "Listening & pronunciation focus"
    ],
    benefits: [
      "Letter sound recognition",
      "Word blending",
      "Reading fluency",
      "Pronunciation improvement",
      "Vocabulary building"
    ],
    outcomes: [
      "Independent reading",
      "Stronger pronunciation",
      "Improved listening skills",
      "Reading confidence"
    ]
  },
  {
    slug: "/programs/handwriting",
    title: "Handwriting Classes",
    short: "Neat, fast and confident handwriting development.",
    subtitle: "Age 5+ · Personalised Coaching",
    description: "A focused program to develop beautiful, neat and confident handwriting through personalised coaching and regular practice.",
    image: handwritingImg,
    icon: Pencil,
    ageGroup: "Ages 5+",
    tags: ["Neatness", "Speed", "Confidence"],
    highlights: [
      "Personalised handwriting coaching",
      "Custom practice sheets",
      "Speed improvement drills",
      "Cursive & print styles",
      "Individual monitoring"
    ],
    benefits: [
      "Personalised coaching",
      "Regular practice sheets",
      "Speed improvement drills",
      "Neatness training",
      "Individual monitoring"
    ],
    outcomes: [
      "Improved writing speed",
      "Better presentation",
      "Enhanced confidence",
      "Cleaner handwriting"
    ]
  },
  {
    slug: "/programs/pre-writing",
    title: "Pre-Writing Skills",
    short: "Grip, tracing and fine motor readiness for writing.",
    subtitle: "Ages 2.5 – 4 · Foundations",
    description: "A foundational pre-writing program that builds pencil grip, tracing skills, hand-eye coordination and fine motor strength — the essential building blocks of writing.",
    image: prewritingImg,
    icon: Sparkles,
    ageGroup: "Ages 2.5 – 4",
    tags: ["Motor Skills", "Coordination", "Pre-Writing"],
    highlights: [
      "Correct pencil grip training",
      "Tracing & pattern practice",
      "Fine motor activities",
      "Hand-eye coordination games",
      "Confidence-first approach"
    ],
    benefits: [
      "Correct pencil grip",
      "Tracing & pattern practice",
      "Fine motor development",
      "Hand-eye coordination",
      "Focus & attention"
    ],
    outcomes: [
      "Ready for formal writing",
      "Better hand control",
      "Improved concentration",
      "Confident strokes"
    ]
  },
  {
    slug: "/programs/abacus",
    title: "Abacus Classes",
    short: "Mental math mastery through colourful abacus learning.",
    subtitle: "Ages 5 – 12 · Mental Math",
    description: "Build lightning-fast mental math, sharper concentration and number confidence through structured, level-based abacus training.",
    image: abacusImg,
    icon: Calculator,
    ageGroup: "Ages 5 – 12",
    tags: ["Mental Math", "Focus", "Speed"],
    highlights: [
      "Level-based curriculum",
      "Mental math drills",
      "Speed & accuracy training",
      "Memory & focus exercises",
      "Confidence-building approach"
    ],
    benefits: [
      "Strong mental calculation",
      "Improved concentration",
      "Memory enhancement",
      "Logical thinking",
      "Boosted academic confidence"
    ],
    outcomes: [
      "Quick mental math",
      "Stronger focus & memory",
      "Better problem-solving",
      "Confident numerical skills"
    ]
  },
  {
    slug: "/programs/ai-robotics",
    title: "AI & Robotics Classes",
    short: "STEM, coding & robotics for curious young innovators.",
    subtitle: "Ages 6 – 12 · STEM",
    description: "Hands-on AI, coding and robotics classes that spark curiosity, creativity and future-ready thinking through fun, age-appropriate projects.",
    image: roboticsImg,
    icon: Cpu,
    ageGroup: "Ages 6 – 12",
    tags: ["STEM", "Coding", "Robotics"],
    highlights: [
      "Introduction to block coding",
      "Hands-on robotics kits",
      "Real-world mini projects",
      "Teamwork & creativity",
      "Future-ready STEM thinking"
    ],
    benefits: [
      "Introduction to coding",
      "Hands-on robotics kits",
      "Computational thinking",
      "Creativity & innovation",
      "Teamwork & problem solving"
    ],
    outcomes: [
      "Foundational coding skills",
      "Confidence with technology",
      "Logical & analytical thinking",
      "Excitement for STEM"
    ]
  }
];
const getProgram = (slug) => programs.find((p) => p.slug === slug);
const getRelatedPrograms = (slug) => programs.filter((p) => p.slug !== slug);
const program$5 = getProgram("/programs/pre-writing");
const $$splitComponentImporter$5 = () => import("./programs.pre-writing-CmdSi5ui.js");
const Route$5 = createFileRoute("/programs/pre-writing")({
  head: () => ({
    meta: [{
      title: `${program$5.title} — CRIS Learning Centre`
    }, {
      name: "description",
      content: program$5.description
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const program$4 = getProgram("/programs/phonics");
const $$splitComponentImporter$4 = () => import("./programs.phonics-DhjqwuiO.js");
const Route$4 = createFileRoute("/programs/phonics")({
  head: () => ({
    meta: [{
      title: `${program$4.title} — CRIS Learning Centre`
    }, {
      name: "description",
      content: program$4.description
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const program$3 = getProgram("/programs/kindergarten-tuition");
const $$splitComponentImporter$3 = () => import("./programs.kindergarten-tuition-CO7aSzP0.js");
const Route$3 = createFileRoute("/programs/kindergarten-tuition")({
  head: () => ({
    meta: [{
      title: `${program$3.title} — CRIS Learning Centre`
    }, {
      name: "description",
      content: program$3.description
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const program$2 = getProgram("/programs/handwriting");
const $$splitComponentImporter$2 = () => import("./programs.handwriting-8lxSBJb-.js");
const Route$2 = createFileRoute("/programs/handwriting")({
  head: () => ({
    meta: [{
      title: `${program$2.title} — CRIS Learning Centre`
    }, {
      name: "description",
      content: program$2.description
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const program$1 = getProgram("/programs/ai-robotics");
const $$splitComponentImporter$1 = () => import("./programs.ai-robotics-BXXR_JO7.js");
const Route$1 = createFileRoute("/programs/ai-robotics")({
  head: () => ({
    meta: [{
      title: `${program$1.title} — CRIS Learning Centre`
    }, {
      name: "description",
      content: program$1.description
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const program = getProgram("/programs/abacus");
const $$splitComponentImporter = () => import("./programs.abacus-BnYi476B.js");
const Route = createFileRoute("/programs/abacus")({
  head: () => ({
    meta: [{
      title: `${program.title} — CRIS Learning Centre`
    }, {
      name: "description",
      content: program.description
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const SitemapDotxmlRoute = Route$c.update({
  id: "/sitemap.xml",
  path: "/sitemap.xml",
  getParentRoute: () => Route$d
});
const ProgramsRoute = Route$b.update({
  id: "/programs",
  path: "/programs",
  getParentRoute: () => Route$d
});
const GalleryRoute = Route$a.update({
  id: "/gallery",
  path: "/gallery",
  getParentRoute: () => Route$d
});
const ContactRoute = Route$9.update({
  id: "/contact",
  path: "/contact",
  getParentRoute: () => Route$d
});
const AboutRoute = Route$8.update({
  id: "/about",
  path: "/about",
  getParentRoute: () => Route$d
});
const IndexRoute = Route$7.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$d
});
const ProgramsIndexRoute = Route$6.update({
  id: "/",
  path: "/",
  getParentRoute: () => ProgramsRoute
});
const ProgramsPreWritingRoute = Route$5.update({
  id: "/pre-writing",
  path: "/pre-writing",
  getParentRoute: () => ProgramsRoute
});
const ProgramsPhonicsRoute = Route$4.update({
  id: "/phonics",
  path: "/phonics",
  getParentRoute: () => ProgramsRoute
});
const ProgramsKindergartenTuitionRoute = Route$3.update({
  id: "/kindergarten-tuition",
  path: "/kindergarten-tuition",
  getParentRoute: () => ProgramsRoute
});
const ProgramsHandwritingRoute = Route$2.update({
  id: "/handwriting",
  path: "/handwriting",
  getParentRoute: () => ProgramsRoute
});
const ProgramsAiRoboticsRoute = Route$1.update({
  id: "/ai-robotics",
  path: "/ai-robotics",
  getParentRoute: () => ProgramsRoute
});
const ProgramsAbacusRoute = Route.update({
  id: "/abacus",
  path: "/abacus",
  getParentRoute: () => ProgramsRoute
});
const ProgramsRouteChildren = {
  ProgramsAbacusRoute,
  ProgramsAiRoboticsRoute,
  ProgramsHandwritingRoute,
  ProgramsKindergartenTuitionRoute,
  ProgramsPhonicsRoute,
  ProgramsPreWritingRoute,
  ProgramsIndexRoute
};
const ProgramsRouteWithChildren = ProgramsRoute._addFileChildren(
  ProgramsRouteChildren
);
const rootRouteChildren = {
  IndexRoute,
  AboutRoute,
  ContactRoute,
  GalleryRoute,
  ProgramsRoute: ProgramsRouteWithChildren,
  SitemapDotxmlRoute
};
const routeTree = Route$d._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  prewritingImg as a,
  abacusImg as b,
  programs as c,
  program$5 as d,
  program$4 as e,
  program$3 as f,
  program$2 as g,
  handwritingImg as h,
  program$1 as i,
  program as j,
  kgImg as k,
  getRelatedPrograms as l,
  router as m,
  phonicsImg as p,
  roboticsImg as r
};
