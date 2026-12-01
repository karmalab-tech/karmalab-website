/*
 * Liquid chrome, procedurally. A slowly moving noise height field is cut at a
 * threshold so it breaks into droplets and pools that merge and split. Each
 * droplet reflects a studio environment (bright sky, dark horizon band, grey
 * floor) and catches a pink rim light at its edges, like the KarmaLab renders.
 */
export const MERCURY_VERT = `
attribute vec2 p;
void main(){ gl_Position = vec4(p, 0.0, 1.0); }
`;

export const MERCURY_FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform float uScale;      // blob size: lower = bigger droplets
uniform float uThreshold;  // how much of the surface is metal (0.4 - 0.6)
uniform vec2 uSeed;

vec3 hash3(vec2 p){
  vec3 q = vec3(dot(p, vec2(127.1,311.7)), dot(p, vec2(269.5,183.3)), dot(p, vec2(419.2,371.9)));
  return fract(sin(q) * 43758.5453);
}
// smooth value noise
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f*f*f*(f*(f*6.0-15.0)+10.0);
  float a = hash3(i).x, b = hash3(i+vec2(1,0)).x, c = hash3(i+vec2(0,1)).x, d = hash3(i+vec2(1,1)).x;
  return mix(mix(a,b,u.x), mix(c,d,u.x), u.y);
}
float field(vec2 p){
  float t = uTime;
  vec2 w = vec2(noise(p*0.7 + vec2(t*0.05, -t*0.04)), noise(p*0.7 + vec2(-t*0.03, t*0.06) + 7.3));
  p += (w - 0.5) * 1.6;               // domain warp: liquid, never grid-like
  float h = noise(p + vec2(0.0, t*0.07)) * 0.62
          + noise(p*2.1 - vec2(t*0.05, 0.0)) * 0.28
          + noise(p*4.3 + t*0.03) * 0.10;
  return h;
}
vec3 env(vec3 r){
  // studio reflection: bright sky, one dark horizon band, grey floor, a softbox
  float y = r.y;
  vec3 sky = mix(vec3(0.5), vec3(0.94), smoothstep(0.05, 0.75, y));
  vec3 floorC = mix(vec3(0.30), vec3(0.05), smoothstep(0.0, -0.7, y));
  vec3 c = mix(floorC, sky, smoothstep(-0.04, 0.12, y));
  c *= 1.0 - 0.85 * exp(-pow((y + 0.02) * 9.0, 2.0));
  c += 0.7 * exp(-pow((r.x - 0.45) * 4.0, 2.0) - pow((y - 0.45) * 3.0, 2.0));
  return c;
}
// domed droplet height: 0 outside, rising like a meniscus inside
float dome(vec2 p){
  float f = field(p);
  float d = clamp((f - uThreshold) / 0.3, 0.0, 1.0);
  // meniscus at the edge, gentle ripples across the surface
  return sqrt(d * (2.0 - d)) + d * (f - uThreshold) * 0.9;
}
void main(){
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  vec2 p = uv * uScale + uSeed;
  float e = 0.004 * uScale;
  float h  = dome(p);
  float hx = dome(p + vec2(e, 0.0));
  float hy = dome(p + vec2(0.0, e));
  float alpha = smoothstep(0.0, 0.06, h);
  vec3 n = normalize(vec3(-(hx - h) / e * 0.22, -(hy - h) / e * 0.22, 1.0));
  vec3 r = reflect(vec3(0.0, 0.0, -1.0), n);
  vec3 col = env(normalize(vec3(r.x, r.y * 1.6 + uv.y * 0.35, r.z)));
  float fres = pow(1.0 - clamp(n.z, 0.0, 1.0), 1.6);
  col = mix(col, vec3(0.984, 0.282, 0.769), clamp(fres * 1.05, 0.0, 0.8)); // pink rim light
  gl_FragColor = vec4(col * alpha, alpha);
}
`;
