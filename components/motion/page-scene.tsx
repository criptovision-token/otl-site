"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

type Ctx = CanvasRenderingContext2D;

const ink = (alpha: number) => `rgba(24, 68, 104, ${alpha})`;
const copper = "rgba(138, 90, 50, 0.9)";

function sceneKey(path: string) {
  if (path === "/") return "observe";
  if (path.startsWith("/platform")) return "pipeline";
  if (path.startsWith("/technology")) return "planes";
  if (path.startsWith("/solutions/defi")) return "bands";
  if (path.startsWith("/solutions/digital-asset")) return "vault";
  if (path.startsWith("/solutions/blockchain-infrastructure")) return "lattice";
  if (path.startsWith("/solutions/tokenization")) return "lifecycle";
  if (path.startsWith("/solutions/web3")) return "bridge";
  if (path.startsWith("/solutions")) return "arc";
  if (path.startsWith("/company/partnerships")) return "clusters";
  if (path.startsWith("/company")) return "horizon";
  if (path.startsWith("/insights")) return "column";
  if (path.startsWith("/careers")) return "steps";
  if (path.startsWith("/contact")) return "converge";
  return "still";
}

function line(ctx: Ctx, x1: number, y1: number, x2: number, y2: number, alpha: number) {
  ctx.strokeStyle = ink(alpha);
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function dot(ctx: Ctx, x: number, y: number, radius: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

function packet(ctx: Ctx, x: number, y: number) {
  dot(ctx, x, y, 2.6, copper);
}

function rx(w: number, t: number) {
  return w * (0.7 + t * 0.22);
}

function ry(h: number, t: number) {
  return h * (0.16 + t * 0.18);
}

function observe(ctx: Ctx, t: number, w: number, h: number) {
  const cx = w * 0.8;
  const cy = h * 0.3;
  const scale = Math.min(w, h) * 0.24;
  const rot = t * 0.00014;
  const rings = [
    { count: 10, radius: 1, spin: 1 },
    { count: 6, radius: 0.58, spin: -1.3 },
  ];
  const points = rings.flatMap((ring) =>
    Array.from({ length: ring.count }, (_, index) => {
      const angle = (index / ring.count) * Math.PI * 2 + rot * ring.spin;
      return { x: cx + Math.cos(angle) * ring.radius * scale, y: cy + Math.sin(angle) * ring.radius * scale * 0.62, index, count: ring.count };
    }),
  );
  points.forEach((point, index) => {
    const next = points.find((item) => item.count === point.count && item.index === (point.index + 1) % point.count);
    if (next) line(ctx, point.x, point.y, next.x, next.y, 0.28);
    if (index % 3 === 0) line(ctx, point.x, point.y, cx, cy, 0.16);
  });
  points.forEach((point) => dot(ctx, point.x, point.y, 1.7, ink(0.7)));
  dot(ctx, cx, cy, 3, ink(0.9));
  const travel = (t * 0.00022) % 1;
  const from = points[Math.floor(travel * 10) % 10];
  if (from) packet(ctx, from.x + (cx - from.x) * (travel % 0.1) * 10, from.y + (cy - from.y) * (travel % 0.1) * 10);
}

function pipeline(ctx: Ctx, t: number, w: number, h: number) {
  const nodes = Array.from({ length: 6 }, (_, index) => ({
    x: rx(w, index / 5),
    y: ry(h, 0.45 + Math.sin(index * 0.7) * 0.04),
  }));
  nodes.forEach((node, index) => {
    if (index < nodes.length - 1) line(ctx, node.x, node.y, nodes[index + 1].x, nodes[index + 1].y, 0.32);
    dot(ctx, node.x, node.y, index === 0 || index === nodes.length - 1 ? 3 : 2, ink(0.75));
  });
  const travel = (t * 0.00018) % 1;
  const span = travel * (nodes.length - 1);
  const i = Math.min(nodes.length - 2, Math.floor(span));
  const local = span - i;
  packet(ctx, nodes[i].x + (nodes[i + 1].x - nodes[i].x) * local, nodes[i].y + (nodes[i + 1].y - nodes[i].y) * local);
}

function planes(ctx: Ctx, t: number, w: number, h: number) {
  const cx = rx(w, 0.55);
  [0.08, 0.4, 0.72].forEach((y, layer) => {
    const width = w * (0.1 - layer * 0.008);
    const height = width * 0.28;
    const cy = ry(h, y);
    ctx.strokeStyle = ink(0.28 + layer * 0.06);
    ctx.strokeRect(cx - width, cy - height * 0.15, width * 2, height);
    const phase = t * 0.0002 + layer;
    for (let index = 0; index < 5; index += 1) {
      const u = (index + 0.5) / 5;
      dot(ctx, cx - width + u * width * 2, cy + Math.sin(phase + index) * height * 0.35, 1.5, ink(0.65));
    }
  });
}

function bands(ctx: Ctx, t: number, w: number, h: number) {
  [1, 0.78, 0.56, 0.36].forEach((span, index) => {
    const y = ry(h, index * 0.22);
    const x2 = rx(w, 1);
    const x1 = rx(w, 1 - span);
    line(ctx, x1, y, x2, y, 0.4);
    dot(ctx, x1, y, 1.8, ink(0.75));
    dot(ctx, x2, y, 1.8, ink(0.75));
  });
  const scan = (Math.sin(t * 0.0008) + 1) / 2;
  packet(ctx, rx(w, scan), ry(h, 0));
}

function vault(ctx: Ctx, t: number, w: number, h: number) {
  const hub = { x: rx(w, 0.05), y: ry(h, 0.5) };
  const targets = [0.05, 0.5, 0.95].map((y) => ({ x: rx(w, 1), y: ry(h, y) }));
  targets.forEach((target) => line(ctx, hub.x, hub.y, target.x, target.y, 0.32));
  dot(ctx, hub.x, hub.y, 3.2, ink(0.85));
  targets.forEach((target) => dot(ctx, target.x, target.y, 2.2, ink(0.75)));
  const which = Math.floor(t / 2800) % targets.length;
  const local = (t % 2800) / 2800;
  const target = targets[which];
  packet(ctx, hub.x + (target.x - hub.x) * local, hub.y + (target.y - hub.y) * local);
}

function lattice(ctx: Ctx, t: number, w: number, h: number) {
  const cols = 4;
  const rows = 3;
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const x = rx(w, col / (cols - 1));
      const y = ry(h, row / (rows - 1));
      if (col < cols - 1) line(ctx, x, y, rx(w, (col + 1) / (cols - 1)), y, 0.24);
      if (row < rows - 1) line(ctx, x, y, x, ry(h, (row + 1) / (rows - 1)), 0.24);
      const wave = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 0.0012 - col * 0.6 - row * 0.4));
      dot(ctx, x, y, 1.8, ink(wave));
    }
  }
}

function lifecycle(ctx: Ctx, t: number, w: number, h: number) {
  const points = Array.from({ length: 5 }, (_, index) => ({
    x: rx(w, index / 4),
    y: ry(h, 0.85 - Math.sin((index / 4) * Math.PI) * 0.7),
  }));
  points.forEach((point, index) => {
    if (index < points.length - 1) line(ctx, point.x, point.y, points[index + 1].x, points[index + 1].y, 0.34);
    dot(ctx, point.x, point.y, 2.1, ink(0.75));
  });
  const travel = (t * 0.00016) % 1;
  const span = travel * (points.length - 1);
  const i = Math.min(points.length - 2, Math.floor(span));
  const local = span - i;
  packet(ctx, points[i].x + (points[i + 1].x - points[i].x) * local, points[i].y + (points[i + 1].y - points[i].y) * local);
}

function bridge(ctx: Ctx, t: number, w: number, h: number) {
  const left = [0.05, 0.35, 0.65, 0.95].map((y) => ({ x: rx(w, 0), y: ry(h, y) }));
  const right = [0.15, 0.5, 0.85].map((y) => ({ x: rx(w, 1), y: ry(h, y) }));
  const active = Math.floor(t / 1600) % left.length;
  left.forEach((node, index) => {
    const target = right[index % right.length];
    line(ctx, node.x, node.y, target.x, target.y, index === active ? 0.55 : 0.18);
    dot(ctx, node.x, node.y, 2, ink(0.7));
  });
  right.forEach((node) => dot(ctx, node.x, node.y, 2.2, ink(0.75)));
  const from = left[active];
  const to = right[active % right.length];
  const local = (t % 1600) / 1600;
  packet(ctx, from.x + (to.x - from.x) * local, from.y + (to.y - from.y) * local);
}

function arc(ctx: Ctx, t: number, w: number, h: number) {
  const cx = rx(w, 0.5);
  const cy = ry(h, 1.15);
  const width = w * 0.1;
  const height = h * 0.14;
  const nodes = Array.from({ length: 5 }, (_, index) => {
    const angle = Math.PI + (index / 4) * Math.PI;
    return { x: cx + Math.cos(angle) * width, y: cy + Math.sin(angle) * height };
  });
  nodes.forEach((node, index) => {
    if (index < nodes.length - 1) line(ctx, node.x, node.y, nodes[index + 1].x, nodes[index + 1].y, 0.34);
    dot(ctx, node.x, node.y, 2.2, ink(0.75));
  });
  const travel = (t * 0.0002) % 1;
  const span = travel * (nodes.length - 1);
  const i = Math.min(nodes.length - 2, Math.floor(span));
  packet(ctx, nodes[i].x + (nodes[i + 1].x - nodes[i].x) * (span - i), nodes[i].y + (nodes[i + 1].y - nodes[i].y) * (span - i));
}

function horizon(ctx: Ctx, t: number, w: number, h: number) {
  const y = ry(h, 0.5);
  line(ctx, rx(w, 0), y, rx(w, 1), y, 0.32);
  packet(ctx, rx(w, (t * 0.00008) % 1), y);
}

function clusters(ctx: Ctx, t: number, w: number, h: number) {
  const left = [
    { x: rx(w, 0.02), y: ry(h, 0.35) },
    { x: rx(w, 0.22), y: ry(h, 0.05) },
    { x: rx(w, 0.28), y: ry(h, 0.62) },
    { x: rx(w, 0.08), y: ry(h, 0.9) },
  ];
  const right = [
    { x: rx(w, 0.72), y: ry(h, 0.28) },
    { x: rx(w, 0.98), y: ry(h, 0.05) },
    { x: rx(w, 0.9), y: ry(h, 0.7) },
    { x: rx(w, 0.68), y: ry(h, 0.85) },
  ];
  left.forEach((node, index) => line(ctx, node.x, node.y, left[(index + 1) % left.length].x, left[(index + 1) % left.length].y, 0.28));
  right.forEach((node, index) => line(ctx, node.x, node.y, right[(index + 1) % right.length].x, right[(index + 1) % right.length].y, 0.28));
  line(ctx, left[1].x, left[1].y, right[0].x, right[0].y, 0.4);
  [...left, ...right].forEach((node) => dot(ctx, node.x, node.y, 1.8, ink(0.75)));
  const local = (t % 3600) / 3600;
  packet(ctx, left[1].x + (right[0].x - left[1].x) * local, left[1].y + (right[0].y - left[1].y) * local);
}

function column(ctx: Ctx, t: number, w: number, h: number) {
  for (let index = 0; index < 6; index += 1) {
    const x = rx(w, index / 5);
    line(ctx, x, ry(h, 0), x, ry(h, 0.55 + (index % 3) * 0.15), 0.26);
  }
  const y = ry(h, (t * 0.00012) % 1);
  line(ctx, rx(w, 0), y, rx(w, 1), y, 0.45);
}

function steps(ctx: Ctx, t: number, w: number, h: number) {
  const pts = [
    { x: rx(w, 0), y: ry(h, 1) },
    { x: rx(w, 0.28), y: ry(h, 1) },
    { x: rx(w, 0.28), y: ry(h, 0.55) },
    { x: rx(w, 0.62), y: ry(h, 0.55) },
    { x: rx(w, 0.62), y: ry(h, 0.08) },
    { x: rx(w, 1), y: ry(h, 0.08) },
  ];
  pts.forEach((point, index) => {
    if (index < pts.length - 1) line(ctx, point.x, point.y, pts[index + 1].x, pts[index + 1].y, 0.34);
  });
  [0, 2, 4].forEach((index) => dot(ctx, pts[index].x, pts[index].y, 2, ink(0.75)));
  dot(ctx, pts[5].x, pts[5].y, 2.4, ink(0.85));
  const travel = (t * 0.00015) % 1;
  const span = travel * (pts.length - 1);
  const i = Math.min(pts.length - 2, Math.floor(span));
  packet(ctx, pts[i].x + (pts[i + 1].x - pts[i].x) * (span - i), pts[i].y + (pts[i + 1].y - pts[i].y) * (span - i));
}

function converge(ctx: Ctx, t: number, w: number, h: number) {
  const target = { x: rx(w, 1), y: ry(h, 0.5) };
  const origins = [0, 0.33, 0.66, 1].map((y) => ({ x: rx(w, 0), y: ry(h, y) }));
  origins.forEach((origin) => line(ctx, origin.x, origin.y, target.x, target.y, 0.28));
  origins.forEach((origin) => dot(ctx, origin.x, origin.y, 1.7, ink(0.6)));
  dot(ctx, target.x, target.y, 3.2, ink(0.9));
  const which = Math.floor(t / 2400) % origins.length;
  const local = (t % 2400) / 2400;
  const origin = origins[which];
  packet(ctx, origin.x + (target.x - origin.x) * local, origin.y + (target.y - origin.y) * local);
}

const scenes = { observe, pipeline, planes, bands, vault, lattice, lifecycle, bridge, arc, horizon, clusters, column, steps, converge, still: () => {} };

export function PageScene({ className = "" }: { className?: string }) {
  const key = sceneKey(usePathname());
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const drawScene = scenes[key as keyof typeof scenes];

    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, width * dpr);
      canvas.height = Math.max(1, height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    let raf = 0;
    const draw = (time: number) => {
      const { width, height } = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, width, height);
      drawScene(ctx, time, width, height);
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [key]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
