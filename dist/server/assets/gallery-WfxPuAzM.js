import { jsxs, Fragment, jsx } from "react/jsx-runtime";
import { useState } from "react";
import { P as PageHero } from "./Section-77_X62GH.js";
import { X } from "lucide-react";
import { p as phonicsImg, h as handwritingImg, k as kgImg } from "./router-Ctw4h_ig.js";
import { n as numbersImg } from "./numbers-D-2TjjNV.js";
import "@tanstack/react-query";
import "@tanstack/react-router";
const g1 = "/assets/gallery1-Bg9YeKGr.jpg";
const g2 = "/assets/gallery2-DZ1wjNMg.jpg";
const g3 = "/assets/gallery3-DflTUddA.jpg";
const g4 = "/assets/gallery4-yFspKNp4.jpg";
const g5 = "/assets/gallery5-D7_4tuvr.jpg";
const g6 = "/assets/gallery6-BCBl_-cQ.jpg";
const items = [{
  src: g1,
  alt: "Children doing art activity"
}, {
  src: phonicsImg,
  alt: "Phonics reading session"
}, {
  src: handwritingImg,
  alt: "Child practising handwriting"
}, {
  src: g2,
  alt: "Student showing artwork"
}, {
  src: kgImg,
  alt: "Kindergarten classroom"
}, {
  src: g4,
  alt: "Annual day celebration"
}, {
  src: numbersImg,
  alt: "Learning numbers with blocks"
}, {
  src: g3,
  alt: "Children raising hands"
}, {
  src: g5,
  alt: "Neat handwriting practice"
}, {
  src: g6,
  alt: "Teacher reading to children"
}];
function Gallery() {
  const [lightbox, setLightbox] = useState(null);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(PageHero, { eyebrow: "Gallery", title: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Moments of ",
      /* @__PURE__ */ jsx("span", { className: "text-gradient", children: "learning & joy" })
    ] }), subtitle: "Take a peek inside our classrooms, programs and celebrations." }),
    /* @__PURE__ */ jsx("section", { className: "container-app py-16", children: /* @__PURE__ */ jsx("div", { className: "columns-1 sm:columns-2 lg:columns-3 gap-5 [&>*]:mb-5", children: items.map((item, i) => /* @__PURE__ */ jsxs("button", { onClick: () => setLightbox(item.src), "aria-label": `View ${item.alt}`, className: "block w-full group relative overflow-hidden rounded-3xl shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-card)] transition-all break-inside-avoid focus:outline-none focus-visible:ring-2 focus-visible:ring-primary", children: [
      /* @__PURE__ */ jsx("img", { src: item.src, alt: item.alt, loading: "lazy", className: "w-full h-auto group-hover:scale-110 transition-transform duration-700" }),
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent opacity-0 group-hover:opacity-100 transition" })
    ] }, i)) }) }),
    lightbox && /* @__PURE__ */ jsxs("div", { className: "fixed inset-0 z-[100] bg-black/85 backdrop-blur grid place-items-center p-4 animate-fade-in", onClick: () => setLightbox(null), children: [
      /* @__PURE__ */ jsx("button", { onClick: () => setLightbox(null), className: "absolute top-5 right-5 w-12 h-12 grid place-items-center rounded-full bg-white/10 text-white hover:bg-white/20", "aria-label": "Close", children: /* @__PURE__ */ jsx(X, { className: "w-6 h-6" }) }),
      /* @__PURE__ */ jsx("img", { src: lightbox, alt: "Gallery view", className: "max-h-[88vh] max-w-[92vw] rounded-2xl object-contain" })
    ] })
  ] });
}
export {
  Gallery as component
};
