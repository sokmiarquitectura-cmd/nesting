// Copia las librerías al programa (así funciona sin internet) y apunta el HTML a ellas.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), lib = path.join(root, 'app', 'lib');
fs.mkdirSync(lib, { recursive: true });
const nm = (...p) => path.join(root, 'node_modules', ...p);
const copias = [
  [nm('pdfjs-dist', 'build', 'pdf.min.js'), 'pdf.min.js'],
  [nm('pdfjs-dist', 'build', 'pdf.worker.min.js'), 'pdf.worker.min.js'],
  [nm('pdf-lib', 'dist', 'pdf-lib.min.js'), 'pdf-lib.min.js']
];
for (const [from, to] of copias) {
  if (!fs.existsSync(from)) { console.error('Falta ' + from + ' (corré npm install primero)'); process.exit(1); }
  fs.copyFileSync(from, path.join(lib, to));
}
const f = path.join(root, 'app', 'index.html');
let h = fs.readFileSync(f, 'utf8');
const cambios = [
  ['https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js', 'lib/pdf.min.js'],
  ['https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js', 'lib/pdf.worker.min.js'],
  ['https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js', 'lib/pdf-lib.min.js']
];
for (const [a, b] of cambios) {
  if (!h.includes(a)) { console.error('No encontré en el HTML: ' + a); process.exit(1); }
  h = h.split(a).join(b);
}
h = h.replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^>]*>\s*/, '');
fs.writeFileSync(f, h);
console.log('Listo: librerías locales en app/lib y HTML sin dependencias de internet.');
