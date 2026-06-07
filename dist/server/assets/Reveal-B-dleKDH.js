import { jsx } from "react/jsx-runtime";
import { useRef, useState, useEffect } from "react";
function Reveal({
  children,
  direction = "up",
  delay = 0,
  className = ""
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);
  const style = { transitionDelay: `${delay}ms` };
  return /* @__PURE__ */ jsx(
    "div",
    {
      ref,
      style,
      className: `reveal reveal-${direction} ${visible ? "is-visible" : ""} ${className}`,
      children
    }
  );
}
export {
  Reveal as R
};
