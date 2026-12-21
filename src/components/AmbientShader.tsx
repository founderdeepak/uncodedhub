import { useEffect, useRef } from 'react';
import { Renderer, Program, Mesh, Triangle } from 'ogl';

/**
 * Subtle 60fps OGL WebGL fragment shader blending Butter (#F7D37B),
 * Raspberry (#CF386D), and Eggplant (#3D1C4F) over Warm Ivory (#FAF8F5).
 * Automatically pauses when off-screen and respects prefers-reduced-motion.
 */
export function AmbientShader({ className = '' }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let renderer: Renderer | null = null;

    try {
      renderer = new Renderer({ alpha: true, dpr: Math.min(window.devicePixelRatio || 1, 1.5) });
      const gl = renderer.gl;
      gl.clearColor(0, 0, 0, 0);
      el.appendChild(gl.canvas);
      gl.canvas.style.width = '100%';
      gl.canvas.style.height = '100%';
      gl.canvas.style.display = 'block';

      const vertex = `
        attribute vec2 position;
        varying vec2 vUv;
        void main() {
          vUv = position * 0.5 + 0.5;
          gl_Position = vec4(position, 0.0, 1.0);
        }
      `;

      const fragment = `
        precision mediump float;
        varying vec2 vUv;
        uniform float uTime;

        void main() {
          vec2 uv = vUv;
          float t = uTime * 0.18;

          float w1 = sin(uv.x * 2.8 + t) * cos(uv.y * 2.2 - t * 0.7);
          float w2 = cos(uv.x * 1.9 - t * 0.8 + uv.y * 2.4);

          vec3 butter   = vec3(0.969, 0.827, 0.482); // #F7D37B
          vec3 rasp     = vec3(0.812, 0.220, 0.427); // #CF386D
          vec3 eggplant = vec3(0.239, 0.110, 0.310); // #3D1C4F

          float band = smoothstep(-0.6, 0.85, w1 * 0.55 + w2 * 0.45);
          vec3 col = mix(butter, rasp, smoothstep(0.15, 0.65, band));
          col = mix(col, eggplant, smoothstep(0.62, 0.98, band));

          // Soft editorial wash — keep center calm for crisp typography contrast
          float edgeMask = smoothstep(0.05, 0.95, length(uv - vec2(0.5, 0.42)) * 1.15);
          float alpha = mix(0.04, 0.16, edgeMask) * (1.0 - smoothstep(0.75, 1.0, uv.y));
          gl_FragColor = vec4(col, alpha);
        }
      `;

      const geometry = new Triangle(gl);
      const program = new Program(gl, {
        vertex,
        fragment,
        uniforms: { uTime: { value: 0 } },
        transparent: true,
      });
      const mesh = new Mesh(gl, { geometry, program });

      const resize = () => {
        if (!renderer || !el) return;
        renderer.setSize(el.clientWidth || 1, el.clientHeight || 1);
      };
      resize();
      window.addEventListener('resize', resize, { passive: true });

      let inView = true;
      const io = new IntersectionObserver(
        (entries) => {
          inView = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.05 }
      );
      io.observe(el);

      const start = performance.now();
      const renderFrame = (now: number) => {
        if (!renderer) return;
        if (inView) {
          program.uniforms.uTime.value = prefersReduced ? 0 : (now - start) * 0.001;
          renderer.render({ scene: mesh });
        }
        if (!prefersReduced) {
          rafId = requestAnimationFrame(renderFrame);
        }
      };

      if (prefersReduced) {
        renderer.render({ scene: mesh });
      } else {
        rafId = requestAnimationFrame(renderFrame);
      }

      return () => {
        cancelAnimationFrame(rafId);
        io.disconnect();
        window.removeEventListener('resize', resize);
        if (gl.canvas.parentNode === el) el.removeChild(gl.canvas);
      };
    } catch {
      return;
    }
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{ background: 'var(--grad-wash)' }}
    />
  );
}
