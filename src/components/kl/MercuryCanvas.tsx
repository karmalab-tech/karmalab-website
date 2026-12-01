import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import { MERCURY_FRAG, MERCURY_VERT } from '../../lib/mercuryShader';

interface MercuryCanvasProps {
  /** Droplet size: lower = bigger pools (1.6 - 3.5) */
  scale?: number;
  /** Share of the surface that is metal: lower = more metal (0.45 - 0.6) */
  threshold?: number;
  /** Different seeds give different shapes */
  seed?: [number, number];
  /** Flow speed multiplier */
  speed?: number;
  className?: string;
  style?: CSSProperties;
}

/**
 * Live liquid chrome (WebGL). The KarmaLab material, generated instead of
 * rendered: droplets that slowly merge and split, reflecting a studio and
 * catching a pink rim light. Pauses off-screen; a single still frame for
 * reduced motion; renders nothing without WebGL.
 */
export const MercuryCanvas = ({
  scale = 2.6,
  threshold = 0.53,
  seed = [3.1, 1.7],
  speed = 1,
  className,
  style,
}: MercuryCanvasProps) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: false });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, MERCURY_VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, MERCURY_FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'uRes');
    const uTime = gl.getUniformLocation(prog, 'uTime');
    gl.uniform1f(gl.getUniformLocation(prog, 'uScale'), scale);
    gl.uniform1f(gl.getUniformLocation(prog, 'uThreshold'), threshold);
    gl.uniform2f(gl.getUniformLocation(prog, 'uSeed'), seed[0], seed[1]);

    // Cap the pixel ratio: the surface is smooth, and it keeps the GPU cool on retina screens.
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
        gl.uniform2f(uRes, w, h);
      }
    };

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let visible = false;
    const t0 = performance.now();
    const draw = (now: number) => {
      resize();
      gl.uniform1f(uTime, 12 + ((now - t0) / 1000) * 0.55 * speed);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (visible && !reduce) raf = requestAnimationFrame(draw);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);
    const ro = new ResizeObserver(() => {
      if (reduce || !visible) draw(performance.now());
    });
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [scale, threshold, seed[0], seed[1], speed]);

  return <canvas ref={ref} aria-hidden className={className} style={style} />;
};
