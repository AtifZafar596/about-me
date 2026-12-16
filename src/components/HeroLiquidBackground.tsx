"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

/**
 * Domain-warped liquid silk GLSL shader inspired by Novak's Hero Deck canvas.
 * Sweeps organic, luminous warm-gold/bronze specular folds across deep burgundy.
 */
const FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 v_uv;
  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec2 u_mouse;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 aspect = vec2(u_resolution.x / max(u_resolution.y, 1.0), 1.0);
    vec2 uv = (v_uv - 0.5) * aspect;
    uv += (u_mouse - 0.5) * 0.08;

    float t = u_time * 0.14;

    // Double domain-warping for sweeping liquid silk folds
    vec2 q = vec2(
      fbm(uv * 1.4 + vec2(t * 0.7, -t * 0.4)),
      fbm(uv * 1.4 + vec2(-t * 0.5, t * 0.6) + vec2(5.2, 1.3))
    );

    vec2 r = vec2(
      fbm(uv * 1.7 + 1.45 * q + vec2(1.7, 9.2) + 0.18 * t),
      fbm(uv * 1.7 + 1.45 * q + vec2(8.3, 2.8) - 0.15 * t)
    );

    float fold = fbm(uv * 1.35 + 1.65 * r);

    // Directional silky wave ridge highlight
    float wave = sin(uv.x * 2.8 + uv.y * 2.1 + r.x * 4.6 + t * 1.1) * 0.5 + 0.5;
    float crest = smoothstep(0.42, 0.96, fold * 0.72 + wave * 0.48);
    float sheen = pow(smoothstep(0.62, 0.99, fold * 0.6 + wave * 0.55), 2.1);

    // Rich Novak palette: deep velvet burgundy -> warm crimson -> luminous champagne gold
    vec3 deepBurgundy = vec3(0.24, 0.025, 0.055);
    vec3 midCrimson   = vec3(0.41, 0.055, 0.09);
    vec3 warmBronze   = vec3(0.66, 0.34, 0.15);
    vec3 goldHighlight = vec3(0.94, 0.85, 0.54);

    vec3 col = mix(deepBurgundy, midCrimson, smoothstep(0.18, 0.68, fold));
    col = mix(col, warmBronze, crest * 0.72);
    col += goldHighlight * sheen * 0.58;

    // Gentle edge vignette so hero text pops effortlessly
    float dist = length(v_uv - 0.5);
    col *= 1.0 - smoothstep(0.45, 1.05, dist) * 0.25;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function HeroLiquidBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      antialias: false,
      powerPreference: "low-power",
      alpha: false,
    });
    if (!gl) return;

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const timeLoc = gl.getUniformLocation(program, "u_time");
    const resLoc = gl.getUniformLocation(program, "u_resolution");
    const mouseLoc = gl.getUniformLocation(program, "u_mouse");

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener("resize", resize);

    let mouseX = 0.5;
    let mouseY = 0.5;
    let targetX = 0.5;
    let targetY = 0.5;

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      targetX = (e.clientX - rect.left) / Math.max(rect.width, 1);
      targetY = 1.0 - (e.clientY - rect.top) / Math.max(rect.height, 1);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let rafId = 0;
    const startTime = performance.now();

    const render = (now: number) => {
      const elapsed = prefersReducedMotion ? 2.4 : (now - startTime) * 0.001;
      mouseX += (targetX - mouseX) * 0.04;
      mouseY += (targetY - mouseY) * 0.04;

      gl.uniform1f(timeLoc, elapsed);
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform2f(mouseLoc, mouseX, mouseY);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [prefersReducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#5a0c14]"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 80% 60% at 22% 24%, rgba(240, 221, 141, 0.25), transparent 65%), radial-gradient(ellipse 70% 55% at 80% 72%, rgba(212, 132, 68, 0.28), transparent 65%), linear-gradient(135deg, #3c060c 0%, #68131d 48%, #42070e 100%)",
      }}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
