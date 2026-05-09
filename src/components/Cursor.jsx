import { useEffect } from "react";

export default function Cursor() {
  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    if (window.matchMedia("(hover: none)").matches) return undefined;

    const dot = document.createElement("div");
    dot.className = "cursor";
    document.body.appendChild(dot);

    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;

    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
    };

    let raf;
    const tick = () => {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onOver = (e) => {
      const target = e.target.closest("a, button, .job, .skill-item, .channel, .edu-card");
      dot.style.width = target ? "28px" : "8px";
      dot.style.height = target ? "28px" : "8px";
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      dot.remove();
    };
  }, []);

  return null;
}
