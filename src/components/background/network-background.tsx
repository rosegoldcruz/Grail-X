"use client";

import * as React from "react";
import { decayNetwork, getNetworkIntensity } from "@/lib/network-signal";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface Packet {
  a: number; // node index
  b: number; // node index
  t: number; // 0..1 along edge
  speed: number;
}

/**
 * Persistent telecom-style network background: glowing orange nodes,
 * pulsing connection lines, and fractional "data packets" flowing along
 * edges. Sits behind ALL UI at low opacity and never fights content.
 *
 * Adaptive: reduces particle count on small screens / low-power devices and
 * fully respects `prefers-reduced-motion`.
 */
export function NetworkBackground() {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Adaptive compression: fewer nodes on small or low-power devices.
    const area = window.innerWidth * window.innerHeight;
    const lowPower =
      (navigator.hardwareConcurrency ?? 4) <= 4 || window.innerWidth < 640;
    const baseCount = Math.round(area / 26000);
    const NODE_COUNT = Math.max(
      10,
      Math.min(lowPower ? 26 : 60, baseCount)
    );

    let width = 0;
    let height = 0;
    let dpr = 1;
    const nodes: Node[] = [];
    const packets: Packet[] = [];

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function seed() {
      nodes.length = 0;
      for (let i = 0; i < NODE_COUNT; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.12,
          vy: (Math.random() - 0.5) * 0.12,
        });
      }
      packets.length = 0;
      const packetCount = Math.round(NODE_COUNT * 0.5);
      for (let i = 0; i < packetCount; i++) {
        packets.push({
          a: Math.floor(Math.random() * NODE_COUNT),
          b: Math.floor(Math.random() * NODE_COUNT),
          t: Math.random(),
          speed: 0.0015 + Math.random() * 0.0025,
        });
      }
    }

    resize();
    seed();

    const MAX_DIST = lowPower ? 150 : 190;
    let raf = 0;
    let last = performance.now();
    let frame = 0;

    function draw(now: number) {
      const dt = Math.min(now - last, 60);
      last = now;
      decayNetwork(dt);
      const boost = getNetworkIntensity(); // 0..1 demand signal
      const speedMul = 1 + boost * 2.4;

      ctx!.clearRect(0, 0, width, height);

      // Drift nodes.
      for (const n of nodes) {
        n.x += n.vx * dt * 0.06 * speedMul;
        n.y += n.vy * dt * 0.06 * speedMul;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
      }

      // Connection lines.
      ctx!.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < MAX_DIST) {
            const alpha = (1 - dist / MAX_DIST) * (0.1 + boost * 0.14);
            ctx!.strokeStyle = `hsla(24, 100%, 55%, ${alpha})`;
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.stroke();
          }
        }
      }

      // Nodes.
      for (const n of nodes) {
        const r = 1.4;
        ctx!.beginPath();
        ctx!.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx!.fillStyle = `hsla(24, 100%, 60%, ${0.5 + boost * 0.4})`;
        ctx!.fill();
      }

      // Fractional data packets flowing along edges.
      for (const p of packets) {
        const a = nodes[p.a];
        const b = nodes[p.b];
        if (!a || !b) continue;
        p.t += p.speed * dt * speedMul;
        if (p.t >= 1) {
          p.t = 0;
          p.a = Math.floor(Math.random() * nodes.length);
          p.b = Math.floor(Math.random() * nodes.length);
        }
        const x = a.x + (b.x - a.x) * p.t;
        const y = a.y + (b.y - a.y) * p.t;
        const cyan = p.a % 2 === 0;
        ctx!.beginPath();
        ctx!.arc(x, y, 1.6, 0, Math.PI * 2);
        ctx!.fillStyle = cyan
          ? `hsla(186, 100%, 55%, ${0.6 + boost * 0.35})`
          : `hsla(24, 100%, 60%, ${0.7 + boost * 0.3})`;
        ctx!.shadowBlur = 8;
        ctx!.shadowColor = cyan
          ? "hsla(186,100%,55%,0.8)"
          : "hsla(24,100%,55%,0.8)";
        ctx!.fill();
        ctx!.shadowBlur = 0;
      }

      frame++;
      // On low power, render packets every other frame's motion is fine;
      // continue the loop.
      if (!reduced) raf = requestAnimationFrame(draw);
    }

    if (reduced) {
      // Render a single static frame for reduced-motion users.
      draw(performance.now());
    } else {
      raf = requestAnimationFrame(draw);
    }

    let resizeTimer: ReturnType<typeof setTimeout>;
    function onResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        resize();
        seed();
      }, 200);
    }
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      void frame;
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10"
      style={{ opacity: 0.12 }}
    >
      <canvas ref={canvasRef} className="h-full w-full" />
      {/* Vignette so the field never fights foreground content. */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,hsl(var(--background))_92%)]" />
    </div>
  );
}
