import { useEffect, useRef } from "react";

// PCB traces with signal pulses; traces near the pointer light up.
export default function Traces() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, g = c.getContext("2d");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w, h, traces = [], raf, mx = -999, my = -999;
    const snap = (v) => Math.round(v / 28) * 28;
    const build = () => {
      const d = devicePixelRatio || 1;
      w = c.clientWidth; h = c.clientHeight;
      c.width = w * d; c.height = h * d; g.setTransform(d, 0, 0, d, 0, 0);
      traces = Array.from({ length: Math.round(w / 34) }, () => {
        const x = snap(Math.random() * w), y = snap(Math.random() * h);
        const dx = (Math.random() < 0.5 ? -1 : 1) * snap(60 + Math.random() * 150);
        const dy = (Math.random() < 0.5 ? -1 : 1) * 56;
        const p = [[x, y], [x + dx, y], [x + dx + Math.sign(dx) * 56, y + dy], [x + dx * 2, y + dy]];
        return { p, t: Math.random(), s: 0.002 + Math.random() * 0.004 };
      });
    };
    const at = (p, t) => {
      const i = Math.min(2, Math.floor(t * 3)), f = t * 3 - i;
      return [p[i][0] + (p[i + 1][0] - p[i][0]) * f, p[i][1] + (p[i + 1][1] - p[i][1]) * f];
    };
    const draw = () => {
      g.clearRect(0, 0, w, h);
      for (const tr of traces) {
        const near = Math.hypot(tr.p[1][0] - mx, tr.p[1][1] - my) < 170;
        g.strokeStyle = g.fillStyle = near ? "#3ee6ff" : "#1d2b52";
        g.lineWidth = 1.5;
        g.beginPath(); tr.p.forEach(([x, y]) => g.lineTo(x, y)); g.stroke();
        for (const [x, y] of [tr.p[0], tr.p[3]]) { g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); }
        tr.t = (tr.t + tr.s * (near ? 3 : 1)) % 1;
        const [x, y] = at(tr.p, tr.t);
        g.fillStyle = "#ffb547"; g.shadowColor = "#ffb547"; g.shadowBlur = 12;
        g.fillRect(x - 2, y - 2, 4, 4); g.shadowBlur = 0;
      }
      if (!still) raf = requestAnimationFrame(draw);
    };
    const move = (e) => {
      const r = c.getBoundingClientRect();
      mx = e.clientX - r.left; my = e.clientY - r.top;
    };
    const resize = () => { cancelAnimationFrame(raf); build(); draw(); };
    resize();
    addEventListener("resize", resize);
    addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", move);
    };
  }, []);
  return <canvas ref={ref} className="traces" aria-hidden="true" />;
}
