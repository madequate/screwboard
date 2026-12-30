// save.js : writes a plate from plate.js as an STL or a 3MF file. The plate lies in the file as it prints, top face down.

// The points as they lie on the bed, with the middle of the plate at x, y
function lying({ points }, x = 0, y = 0) {
  const low = [Infinity, Infinity], top = [-Infinity, -Infinity], turned = new Float32Array(points.length);
  for (let i = 0; i < points.length; i += 3) for (const k of [0, 1]) {
    low[k] = Math.min(low[k], points[i + k]);
    top[k] = Math.max(top[k], points[i + k]);
  }
  for (let i = 0; i < points.length; i += 3) {
    turned[i] = points[i] - (low[0] + top[0]) / 2 + x;
    turned[i + 1] = (low[1] + top[1]) / 2 - points[i + 1] + y;
    turned[i + 2] = -points[i + 2] || 0;               // 0 and not -0
  }
  return turned;
}

export function stl(mesh, title) {
  const points = lying(mesh), { triangles } = mesh, buffer = new ArrayBuffer(84 + 50 * triangles.length / 3), view = new DataView(buffer);
  for (let i = 0; i < 80; i++) view.setUint8(i, title.charCodeAt(i) & 127 || 32);
  view.setUint32(80, triangles.length / 3, true);
  for (let t = 0, at = 84; t < triangles.length; t += 3, at += 50)
    for (let k = 0; k < 3; k++) for (let i = 0; i < 3; i++) view.setFloat32(at + 12 + 12 * k + 4 * i, points[3 * triangles[t + k] + i], true);
  return buffer;
}

// ---------------------------------------------------------------- 3MF: a zip file with the model as text. PrusaSlicer also takes the two walls and the infill from it

const XML = '<?xml version="1.0" encoding="UTF-8"?>\n';
const clean = text => text.replace(/[<>&"]/g, sign => `&#${sign.charCodeAt()};`);

// title and link are written into the file, at: the middle of the printer's bed
export async function threeMF(mesh, { title, link, at }) {
  const count = mesh.triangles.length / 3, name = clean(title);
  const setting = (type, key, value) => `<metadata type="${type}" key="${key}" value="${value}"/>\n`;
  return zip({
    "[Content_Types].xml": [XML, '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>',
      '<Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>'],
    "_rels/.rels": [XML, '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel-1" ',
      'Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>'],
    "3D/3dmodel.model": model(mesh, name, clean(link), at),
    "Metadata/Slic3r_PE_model.config": [XML, '<config>\n<object id="1" instances_count="1">\n', setting("object", "name", name), setting("object", "perimeters", 2),
      setting("object", "fill_density", "15%"), setting("object", "fill_pattern", "gyroid"), `<volume firstid="0" lastid="${count - 1}">\n`, setting("volume", "name", name),
      setting("volume", "volume_type", "ModelPart"), setting("volume", "matrix", "1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 1"), "</volume>\n</object>\n</config>\n"]
  });
}

function* model(mesh, name, link, [x, y]) {
  const points = lying(mesh), { triangles } = mesh, SOME = 9000, short = v => Math.round(v * 1e4) / 1e4 || 0;
  yield XML + '<model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02" xmlns:slic3rpe="http://schemas.slic3r.org/3mf/2017/06">\n'
    + `<metadata name="slic3rpe:Version3mf">1</metadata>\n<metadata name="Title">${name}</metadata>\n<metadata name="Designer">madequate</metadata>\n<metadata name="Description">${link}</metadata>\n`
    + `<metadata name="LicenseTerms">CC BY-NC-SA 4.0</metadata>\n<resources>\n<object id="1" type="model" name="${name}"><mesh><vertices>\n`;
  for (let i = 0; i < points.length; i += SOME) {
    let text = "";
    for (let k = i; k < Math.min(i + SOME, points.length); k += 3) text += `<vertex x="${short(points[k])}" y="${short(points[k + 1])}" z="${short(points[k + 2])}"/>\n`;
    yield text;
  }
  yield "</vertices><triangles>\n";
  for (let i = 0; i < triangles.length; i += SOME) {
    let text = "";
    for (let k = i; k < Math.min(i + SOME, triangles.length); k += 3) text += `<triangle v1="${triangles[k]}" v2="${triangles[k + 1]}" v3="${triangles[k + 2]}"/>\n`;
    yield text;
  }
  yield `</triangles></mesh></object>\n</resources>\n<build><item objectid="1" transform="1 0 0 0 1 0 0 0 1 ${x} ${y} 0"/></build>\n</model>\n`;
}

const TABLE = Uint32Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? n >>> 1 ^ 0xedb88320 : n >>> 1; return n; });

// files: { path: pieces of text, one after the other }
async function zip(files) {
  const parts = [], list = [], encoder = new TextEncoder(), packs = typeof CompressionStream === "function";
  let start = 0, rest = performance.now();
  // numbers: [bytes, value], the lowest byte first
  const header = (...numbers) => new Uint8Array(numbers.flatMap(([bytes, value]) => Array.from({ length: bytes }, (_, i) => value / 256 ** i & 255)));
  for (const [path, pieces] of Object.entries(files)) {
    let sum = -1, size = 0;
    const stream = new ReadableStream({                // a piece at a time, with a short rest now and then, so the page stays awake
      async pull(control) {
        const { value, done } = pieces.next ? pieces.next() : { value: pieces.join(""), done: size > 0 };
        if (done) return control.close();
        const bytes = encoder.encode(value);
        for (const byte of bytes) sum = sum >>> 8 ^ TABLE[(sum ^ byte) & 255];
        size += bytes.length;
        control.enqueue(bytes);
        if (performance.now() - rest < 50) return;
        await new Promise(resolve => setTimeout(resolve));
        rest = performance.now();
      }
    });
    const data = await new Response(packs ? stream.pipeThrough(new CompressionStream("deflate-raw")) : stream).blob();
    const about = [[2, 20], [2, 0x800], [2, packs ? 8 : 0], [2, 0], [2, 0x5c21], [4, ~sum >>> 0], [4, data.size], [4, size], [2, path.length], [2, 0]];
    const front = header([4, 0x04034b50], ...about);
    list.push(header([4, 0x02014b50], [2, 20], ...about, [2, 0], [2, 0], [2, 0], [4, 0], [4, start]), path);
    parts.push(front, path, data);
    start += front.length + path.length + data.size;
  }
  const length = list.reduce((sum, part) => sum + part.length, 0), count = list.length / 2;
  return new Blob([...parts, ...list, header([4, 0x06054b50], [2, 0], [2, 0], [2, count], [2, count], [4, length], [4, start], [2, 0])], { type: "model/3mf" });
}
