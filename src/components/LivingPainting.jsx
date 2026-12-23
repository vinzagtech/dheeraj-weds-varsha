import { useEffect, useRef } from 'react';

/*
 * Brings the 1280x720 Radha Krishna painting gently to life with one small WebGL shader:
 * the swing sways, leaves rustle, the pond ripples and the lamp flames flicker.
 * Coordinates in the shader are pixels of that picture, so a different picture needs new ones.
 * Without WebGL, or with "reduce motion" on, the still picture is shown.
 */
const VERT = 'attribute vec2 p; varying vec2 v; void main(){ v = vec2(p.x*.5+.5, .5-p.y*.5); gl_Position = vec4(p,0.,1.); }';
const FRAG = `
precision highp float;
varying vec2 v; uniform sampler2D img; uniform float t;
float band(float a, float b, float c, float d, float x){ return smoothstep(a,b,x)*(1.-smoothstep(c,d,x)); }
float lamp(vec2 q, vec2 c, float r){ return exp(-dot(q-c,q-c)/(r*r)); }
void main(){
  vec2 q = v*vec2(1280.,720.);
  float low = smoothstep(490.,525.,q.y);
  float swing = mix(band(290.,372.,915.,1000.,q.x), band(422.,470.,850.,900.,q.x), low) * (1.-smoothstep(640.,705.,q.y));
  float s = sin(t*1.05);
  vec2 d = vec2(s*8.*(.12+.88*q.y/640.), -abs(s)*1.2) * swing;
  float leaf = (1.-smoothstep(90.,190.,q.y)) * (1.-swing*.8);
  d += leaf*vec2(sin(t*1.3+q.x*.021+q.y*.03), cos(t*1.1+q.x*.017))*2.2;
  float pond = band(375.,400.,480.,520.,q.y) * (1.-swing);
  d += pond*vec2(sin(q.y*.45+t*2.1)*1.3, 0.);
  vec3 c = texture2D(img, (q-d)/vec2(1280.,720.)).rgb;
  float f = .5+.28*sin(t*9.)+.22*sin(t*14.3+1.7);
  float g = .5+.28*sin(t*8.3+2.)+.22*sin(t*12.7);
  float glow = f*(lamp(q,vec2(350.,570.),30.)+lamp(q,vec2(405.,570.),30.)) + g*(lamp(q,vec2(918.,570.),30.)+lamp(q,vec2(978.,570.),30.));
  c += vec3(1.,.66,.25)*glow*.42;
  float ray = smoothstep(.75,1.,sin((q.x+q.y*.55)*.006 - t*.35));
  c += vec3(1.,.88,.6)*ray*.07;
  gl_FragColor = vec4(c,1.);
}`;

function start(canvas, img) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
  if (!gl) return null;
  const prog = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    gl.attachShader(prog, sh);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(prog, 0, 'p');
  gl.vertexAttribPointer(gl.getAttribLocation(prog, 'p'), 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
  for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  const time = gl.getUniformLocation(prog, 't');
  return (seconds) => { gl.uniform1f(time, seconds); gl.drawArrays(gl.TRIANGLES, 0, 3); };
}

export default function LivingPainting({ src }) {
  const canvasRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    let draw = null;
    let frame = 0;
    let last = 0;
    let visible = true;

    const loop = (now) => {
      frame = visible && !document.hidden ? requestAnimationFrame(loop) : 0;
      if (now - last < 30) return; // ~30 fps is enough and saves phone battery
      last = now;
      draw(now / 1000);
    };
    const wake = () => { if (draw && !frame) frame = requestAnimationFrame(loop); };
    const init = () => {
      draw = draw || start(canvas, img);
      if (draw) { draw(0); canvas.classList.add('is-on'); wake(); }
    };
    const lost = (e) => { e.preventDefault(); cancelAnimationFrame(frame); frame = 0; draw = null; canvas.classList.remove('is-on'); };

    if (img.complete && img.naturalWidth) init();
    else img.addEventListener('load', init, { once: true });
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); });
    io.observe(canvas);
    document.addEventListener('visibilitychange', wake);
    canvas.addEventListener('webglcontextlost', lost);
    canvas.addEventListener('webglcontextrestored', init);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      img.removeEventListener('load', init);
      document.removeEventListener('visibilitychange', wake);
      canvas.removeEventListener('webglcontextlost', lost);
      canvas.removeEventListener('webglcontextrestored', init);
    };
  }, [src]);

  return (
    <div className="living">
      <img ref={imgRef} src={src} alt="" />
      <canvas ref={canvasRef} width="1280" height="720" />
    </div>
  );
}
