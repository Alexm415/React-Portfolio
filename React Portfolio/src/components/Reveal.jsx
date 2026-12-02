import { useLayoutEffect, useRef, useState } from "react";

// Fades content in once it scrolls into view. Content already in the
// first viewport is shown before paint so a starting opacity of 0 does
// not hold back Speed Index. CSS disables the motion for reduced motion.
export default function Reveal({ as: Tag = "div", className = "", children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      setShown(true);
      return undefined;
    }
    if (el.getBoundingClientRect().top < window.innerHeight) {
      setShown(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${shown ? "is-visible" : ""} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
