"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { routes } from "@/content/site";

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Garde les UTM du QR code jusqu'au formulaire de visite (donc jusqu'au CRM). */
export function ReserveLink({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const params = useSearchParams();
  const kept = new URLSearchParams();
  params.forEach((value, key) => {
    if (key.startsWith("utm_")) kept.set(key, value);
  });
  const query = kept.toString();
  return (
    <Link href={query ? `${routes.reserver}?${query}` : routes.reserver} className={className}>
      {children}
    </Link>
  );
}

/** Le chantier se construit, tient quelques secondes, puis recommence. */
export function ConstructionFilm({
  src,
  poster,
  alt,
  className,
}: {
  src: string;
  poster: string;
  alt: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || reducedMotion()) return;
    let timer = 0;
    // React n'écrit pas toujours l'attribut `muted`, exigé pour la lecture auto.
    video.muted = true;
    const play = () => void video.play().catch(() => {});
    const again = () => {
      timer = window.setTimeout(() => {
        video.currentTime = 0;
        play();
      }, 4000);
    };
    video.addEventListener("ended", again);
    play();
    return () => {
      video.removeEventListener("ended", again);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      aria-label={alt}
      muted
      playsInline
      preload="metadata"
    />
  );
}

const VERTEX =
  "attribute vec2 a;varying vec2 q;void main(){q=a;gl_Position=vec4(a,0.,1.);}";
/* Projette l'image équirectangulaire en vue naturelle : u = cap, hauteur, ratio. */
const FRAGMENT =
  "precision highp float;varying vec2 q;uniform sampler2D i;uniform vec3 u;" +
  "void main(){vec3 d=normalize(vec3(q.x*u.z,q.y,.98));float c=cos(u.y),s=sin(u.y);" +
  "d=vec3(d.x,d.y*c+d.z*s,d.z*c-d.y*s);float l=(atan(d.x,d.z)+u.x)/6.2831853;" +
  "gl_FragColor=texture2D(i,vec2(l-floor(l),.5-asin(clamp(d.y,-1.,1.))/3.1415927));}";

/**
 * Aperçu 360° léger, sans librairie : tourne seul, se tourne du doigt.
 * Sans WebGL, l'image de fond reste visible.
 */
export function Panorama({
  src,
  label,
  className,
  hintClassName,
}: {
  src: string;
  label: string;
  className?: string;
  hintClassName?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { antialias: false });
    if (!canvas || !gl) return;

    const still = reducedMotion();
    const view = { yaw: 4.3, pitch: 0 };
    let drag: { x: number; y: number } | null = null;
    let frame = 0;
    let last = 0;
    let ready = false;
    let visible = false;

    const program = gl.createProgram();
    for (const [type, source] of [
      [gl.VERTEX_SHADER, VERTEX],
      [gl.FRAGMENT_SHADER, FRAGMENT],
    ] as const) {
      const shader = gl.createShader(type);
      if (!shader) return;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.bindAttribLocation(program, 0, "a");
    gl.linkProgram(program);
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const uniform = gl.getUniformLocation(program, "u");

    const draw = (time: number) => {
      const elapsed = Math.min(50, time - last);
      last = time;
      if (!drag && !still) {
        view.yaw += elapsed * 0.00022;
        view.pitch *= 0.985;
      }
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      const width = Math.round(canvas.clientWidth * ratio);
      const height = Math.round(canvas.clientHeight * ratio);
      if (width && height) {
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
        }
        gl.viewport(0, 0, width, height);
        gl.uniform3f(uniform, view.yaw, view.pitch, width / height);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      frame = requestAnimationFrame(draw);
    };
    // Rien ne tourne hors écran : c'est la batterie du téléphone.
    const sync = () => {
      if (ready && visible && !frame) frame = requestAnimationFrame(draw);
      if (!visible && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(canvas);

    const image = new Image();
    image.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      ready = true;
      sync();
    };
    image.src = src;

    const down = (e: PointerEvent) => {
      drag = { x: e.clientX, y: e.clientY };
      canvas.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      view.yaw -= (e.clientX - drag.x) * 0.0045;
      view.pitch = Math.max(-0.7, Math.min(0.7, view.pitch + (e.clientY - drag.y) * 0.003));
      drag = { x: e.clientX, y: e.clientY };
    };
    const up = () => {
      drag = null;
    };
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);

    return () => {
      image.onload = null;
      observer.disconnect();
      cancelAnimationFrame(frame);
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
    };
  }, [src]);

  return (
    <div className={className} style={{ backgroundImage: `url(${src})` }}>
      <canvas ref={ref} role="img" aria-label={label} />
      <span className={hintClassName}>Glissez pour regarder autour</span>
    </div>
  );
}
