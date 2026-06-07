import { jsx, jsxs } from "react/jsx-runtime";
function Marquee({ children, speed = 40 }) {
  return /* @__PURE__ */ jsx("div", { className: "group relative overflow-hidden marquee-mask", children: /* @__PURE__ */ jsxs(
    "div",
    {
      className: "flex w-max gap-5 animate-marquee group-hover:[animation-play-state:paused]",
      style: { animationDuration: `${speed}s` },
      children: [
        /* @__PURE__ */ jsx("div", { className: "flex gap-5 shrink-0", children }),
        /* @__PURE__ */ jsx("div", { className: "flex gap-5 shrink-0", "aria-hidden": "true", children })
      ]
    }
  ) });
}
export {
  Marquee as M
};
