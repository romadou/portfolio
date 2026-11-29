export const gridVertexShader = `
attribute vec2 a_position;
varying vec2 v_texCoord;

void main() {
  v_texCoord = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`

export const gridFragmentShader = `
precision highp float;
uniform float u_time;
uniform vec2 u_resolution;
varying vec2 v_texCoord;

float grid(vec2 uv, float res) {
  vec2 cell = fract(uv * res);
  vec2 edge = abs(cell - 0.5);
  vec2 line = smoothstep(0.47, 0.495, edge);
  return max(line.x, line.y);
}

void main() {
  vec2 uv = v_texCoord;
  vec2 p = uv * 2.0 - 1.0;
  p.x *= u_resolution.x / u_resolution.y;

  // Technical color palette
  vec3 baseBg = vec3(0.05, 0.05, 0.06);
  vec3 roseGold = vec3(0.72, 0.43, 0.48);
  vec3 accentColor = vec3(0.9, 0.7, 0.7);

  // Dynamic grid with perspective tilt
  float time = u_time * 0.2;
  vec2 gridUV = p;
  gridUV.y += 1.0 / (gridUV.y + 1.5);

  float g1 = grid(gridUV + vec2(0.0, time), 10.0) * 0.3;
  float g2 = grid(gridUV + vec2(0.0, time * 0.5), 30.0) * 0.1;

  // Scanned line effect
  float scanline = smoothstep(0.1, 0.0, abs(sin(gridUV.y * 10.0 - time * 5.0))) * 0.1;

  // Data points
  float points = 0.0;
  vec2 pointUV = fract(gridUV * 15.0) - 0.5;
  if (length(pointUV) < 0.05) {
    float rand = fract(sin(dot(floor(gridUV * 15.0), vec2(12.9898, 78.233))) * 43758.5453);
    if (rand > 0.9) points = sin(time * 2.0 + rand * 10.0) * 0.5 + 0.5;
  }

  vec3 color = baseBg;
  color += roseGold * (g1 + g2);
  color += accentColor * scanline;
  color += roseGold * points;

  // Vignette
  float vignette = 1.0 - length(p * 0.5);
  color *= vignette;

  gl_FragColor = vec4(color, 1.0);
}
`
