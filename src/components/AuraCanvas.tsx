"use client";
import { useEffect, useRef } from "react";

const VERTEX = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";

/**
 * Liquid pearl: a domain-warped field mixed through neighbouring hues only,
 * so the blends stay luminous instead of turning grey.
 */
const FRAGMENT = `
precision highp float;
uniform vec2 res;
uniform float time;
uniform vec2 pointer;

const vec3 PEARL = vec3(1., .957, .906);
const vec3 BUTTER = vec3(1., .867, .6);
const vec3 APRICOT = vec3(1., .647, .447);
const vec3 ROSE = vec3(1., .525, .58);
const vec3 LILAC = vec3(.765, .698, 1.);

void main() {
  vec2 uv = gl_FragCoord.xy / res;
  vec2 p = (uv - .5) * res / sqrt(res.x * res.y) * 1.75 + 2.;
  p += (pointer - .5) * .18;

  for (int i = 1; i < 6; i++) {
    float k = float(i);
    p.x += .52 / k * sin(k * 1.45 * p.y + time * .22 + k * .9);
    p.y += .52 / k * cos(k * 1.35 * p.x - time * .18 + k * 1.7);
  }

  float a = .5 + .5 * sin(p.x * 1.5 + time * .06);
  float b = .5 + .5 * sin(p.y * 1.8 + 1.4);
  float c = .5 + .5 * sin((p.x + p.y) * 1.25 - time * .08);

  vec3 col = mix(PEARL, BUTTER, smoothstep(.35, 1., a) * .85);
  col = mix(col, APRICOT, smoothstep(.4, 1., b) * .85);
  col = mix(col, ROSE, smoothstep(.45, 1., c * (.5 + .5 * b)) * .95);
  col = mix(col, LILAC, smoothstep(.42, .95, (1. - a) * (.45 + .55 * c)) * .95);

  float fold = pow(.5 + .5 * sin(p.x * 2.2 + p.y * 3.1), 5.);
  col = mix(col, vec3(1., .992, .97), fold * .5);
  gl_FragColor = vec4(col, 1.);
}`;

/**
 * Animated gradient that fills its positioned parent. The parent should carry an
 * `aura-*` class, which shows through if WebGL is unavailable.
 */
export default function AuraCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { antialias: false, powerPreference: "low-power" });
    if (!canvas || !gl) return;

    const program = gl.createProgram()!;
    for (const [type, source] of [
      [gl.VERTEX_SHADER, VERTEX],
      [gl.FRAGMENT_SHADER, FRAGMENT],
    ] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(program, 0, "a");
    gl.vertexAttribPointer(gl.getAttribLocation(program, "a"), 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "res");
    const uTime = gl.getUniformLocation(program, "time");
    const uPointer = gl.getUniformLocation(program, "pointer");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = { x: 0.5, y: 0.5 };
    const pointer = { x: 0.5, y: 0.5 };
    let frame = 0;
    let visible = false;
    let last = 0;

    const draw = (now: number) => {
      pointer.x += (target.x - pointer.x) * 0.04;
      pointer.y += (target.y - pointer.y) * 0.04;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, 14 + now / 1000);
      gl.uniform2f(uPointer, pointer.x, pointer.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.style.opacity = "1";
    };

    // 30fps is plenty for something this slow, and halves the GPU work.
    const loop = (now: number) => {
      if (!visible) return;
      if (now - last > 32) {
        last = now;
        draw(now);
      }
      frame = requestAnimationFrame(loop);
    };

    // The image is all soft colour, so a low-resolution buffer looks identical.
    const resize = () => {
      const scale = Math.min(1, 640 / Math.max(canvas.clientWidth, canvas.clientHeight, 1));
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      draw(still ? 0 : performance.now());
    };

    const onPointer = (e: PointerEvent) => {
      target.x = e.clientX / window.innerWidth;
      target.y = 1 - e.clientY / window.innerHeight;
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const viewObserver = new IntersectionObserver(([entry]) => {
      const wasVisible = visible;
      visible = entry.isIntersecting && !still;
      if (visible && !wasVisible) frame = requestAnimationFrame(loop);
    });
    viewObserver.observe(canvas);
    window.addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      visible = false;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      viewObserver.disconnect();
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return (
    <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-1000" />
  );
}
