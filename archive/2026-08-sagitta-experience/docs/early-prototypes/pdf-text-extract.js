// Minimal PDF text extractor (FlateDecode streams + Tj/TJ text operators)
const fs = require('fs');
const zlib = require('zlib');

const buf = fs.readFileSync(process.argv[2]);
const out = [];
let pos = 0;
const streamMark = Buffer.from('stream');
const endMark = Buffer.from('endstream');

function unescape(s) {
  return s
    .replace(/\\([nrtbf()\\])/g, (_, c) => ({ n: '\n', r: '\r', t: '\t', b: '\b', f: '\f', '(': '(', ')': ')', '\\': '\\' }[c]))
    .replace(/\\\d{1,3}/g, (m) => String.fromCharCode(parseInt(m.slice(1), 8)))
    .replace(/\\\\/g, '\\');
}

while (true) {
  const start = buf.indexOf(streamMark, pos);
  if (start < 0) break;
  let dataStart = start + 6;
  if (buf[dataStart] === 13 && buf[dataStart + 1] === 10) dataStart += 2;
  else if (buf[dataStart] === 10) dataStart += 1;
  const end = buf.indexOf(endMark, dataStart);
  if (end < 0) break;
  const raw = buf.slice(dataStart, end);
  let data;
  try { data = zlib.inflateSync(raw); } catch { data = raw; }
  const s = data.toString('latin1');
  // (text) Tj  or  [(a)(b)] TJ  — capture parenthesized literals
  const re = /\(((?:[^()\\]|\\.)*)\)/g;
  let m;
  while ((m = re.exec(s)) !== null) {
    out.push(unescape(m[1]));
  }
  pos = end + 9;
}
const text = out.join('\n');
if (text.trim().length > 0) {
  process.stdout.write(text);
} else {
  process.stderr.write('NO_TEXT_EXTRACTED\n');
  process.exit(2);
}
