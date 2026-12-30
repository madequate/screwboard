// shaders.js : how viewer.js draws: light, soft shadows, thin lines, and the shadow on the floor

const LIT = `
uniform highp sampler2DShadow shadows;
// 1 in the light, 0 in the shadow, soft at the edge
float lit(vec3 p, float bias, float blur) {
  float turn = 6.283*fract(52.9829189*fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))), sum = 0.;
  for (int i = 0; i < 20; i++) {
    float r = blur*sqrt((float(i) + .5)/20.), a = float(i)*2.39996 + turn;
    sum += texture(shadows, vec3(p.xy + r*vec2(cos(a), sin(a)), p.z - bias));
  }
  return sum/20.;
}`;

// name: [for every corner, for every pixel]
export const SHADERS = {
  body: [`
layout(location = 0) in vec3 point;
layout(location = 1) in vec3 normal;
layout(location = 2) in vec4 paint;                    // colour of the triangle, with alpha 0: the part has one colour
uniform mat4 place, camera, lamp;
uniform vec3 colour;
out vec3 at, facing, fromLamp, tint;
void main() {
  vec4 p = place*vec4(point, 1.);
  at = p.xyz;  facing = mat3(place)*normal;  fromLamp = (lamp*p).xyz*.5 + .5;
  tint = pow(mix(colour, paint.rgb, paint.a), vec3(2.2));
  gl_Position = camera*p;
}`, `${LIT}
in vec3 at, facing, fromLamp, tint;
uniform vec3 eye, toLamp;
out vec4 result;
void main() {
  vec3 n = normalize(facing), see = normalize(eye - at);
  float key = max(dot(n, toLamp), 0.);
  if (key > 0.) key *= lit(fromLamp, .0012 + .004*(1. - key), .0045);
  vec3 light = mix(vec3(.17, .165, .16), vec3(.44, .45, .47), n.z*.5 + .5)      // from below, from above
             + .10*max(dot(n, normalize(vec3(-toLamp.xy, .25))), 0.)            // from the other side
             + key*vec3(.80, .785, .76);
  float shine = pow(max(dot(n, normalize(toLamp + see)), 0.), 38.)*key*.16
              + pow(1. - max(dot(n, see), 0.), 4.)*.05;
  result = vec4(pow(tint*light + shine, vec3(1./2.2)), 1.);
}`],

  floor: [`
layout(location = 0) in vec3 point;
uniform mat4 camera, lamp;
uniform vec3 middle;
uniform float size;
out vec3 fromLamp;
out vec2 off;
void main() {
  vec4 p = vec4(middle + point*size*1.6, 1.);
  off = point.xy*1.6;  fromLamp = (lamp*p).xyz*.5 + .5;  gl_Position = camera*p;
}`, `${LIT}
in vec3 fromLamp;
in vec2 off;
out vec4 result;
void main() { result = vec4(0., 0., 0., (1. - lit(fromLamp, .001, .012))*.32*(1. - smoothstep(.9, 1.6, length(off)))); }`],

  shadow: [`
layout(location = 0) in vec3 point;
uniform mat4 place, lamp;
void main() { gl_Position = lamp*place*vec4(point, 1.); }`, `
void main() {}`],

  line: [`
layout(location = 0) in vec3 point;
uniform mat4 place, camera;
void main() { gl_Position = camera*place*vec4(point, 1.);  gl_Position.z -= .00008*gl_Position.w; }`, `
out vec4 result;
void main() { result = vec4(vec3(.05), 1.)*.27; }`]
};

// a shader program, as a function that switches to it and sets its values: matrices, vectors or numbers
export function program(gl, [vertex, fragment]) {
  const p = gl.createProgram(), places = {};
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, "#version 300 es\nprecision highp float;" + source);
    gl.compileShader(shader);
    gl.attachShader(p, shader);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error("Shader: " + gl.getProgramInfoLog(p));
  return values => {
    gl.useProgram(p);
    for (const [name, v] of Object.entries(values)) {
      const at = places[name] ??= gl.getUniformLocation(p, name);
      if (v.length === 16) gl.uniformMatrix4fv(at, false, v);
      else if (v.length === 3) gl.uniform3fv(at, v);
      else gl.uniform1f(at, v);
    }
  };
}

// points on the graphics card, as a function that draws them (and forgets them). attributes: [size, type, first byte]
export function shape(gl, data, attributes, stride = 0) {
  const object = gl.createVertexArray();
  gl.bindVertexArray(object);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  attributes.forEach(([size, type, from], i) => {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, size, type, type !== gl.FLOAT, stride, from);
  });
  const count = data.byteLength / (stride || 12);
  const draw = kind => { gl.bindVertexArray(object); gl.drawArrays(kind, 0, count); };
  draw.forget = () => { gl.deleteVertexArray(object); gl.deleteBuffer(buffer); };
  return draw;
}
