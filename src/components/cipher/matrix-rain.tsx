"use client";

import { useEffect, useRef } from "react";

/**
 * Matrix-style digital rain canvas background.
 * Uses katakana + binary + latin for authentic Mr.Robot feel.
 */
export function MatrixRain({
  opacity = 0.35,
  speed = 1,
  fontSize = 14,
  color = "#22D3EE",
  className = "",
}: {
  opacity?: number;
  speed?: number;
  fontSize?: number;
  color?: string;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let width = 0;
    let height = 0;
    let columns = 0;
    let drops: number[] = [];

    const chars =
      "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜｦﾝ01ABCDEFGHIJKLMNOPQRSTUVWXYZ<>{}[]/\\";
    const charArr = chars.split("");

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.parentElement?.clientWidth ?? window.innerWidth;
      height = canvas.parentElement?.clientHeight ?? window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);
      columns = Math.floor(width / fontSize);
      drops = Array(columns).fill(0).map(() => Math.random() * -100);
    };
    resize();

    const draw = () => {
      // Fade trail
      ctx.fillStyle = "rgba(2, 3, 10, 0.08)";
      ctx.fillRect(0, 0, width, height);

      ctx.font = `${fontSize}px "Geist Mono", monospace`;
      ctx.textBaseline = "top";

      for (let i = 0; i < drops.length; i++) {
        const ch = charArr[Math.floor(Math.random() * charArr.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Bright head
        if (Math.random() > 0.975) {
          ctx.fillStyle = "#FFFFFF";
          ctx.fillText(ch, x, y);
        } else {
          ctx.fillStyle = color;
          ctx.globalAlpha = 0.7;
          ctx.fillText(ch, x, y);
          ctx.globalAlpha = 1;
        }

        if (y > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i] += speed;
      }
      raf = requestAnimationFrame(draw);
    };
    draw();

    const onResize = () => resize();
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [speed, fontSize, color]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      style={{ opacity }}
    />
  );
}
