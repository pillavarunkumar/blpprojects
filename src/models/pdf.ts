// A small PDF writer for the brochures: A4, built-in fonts, soft brand colours.
const W = 595, H = 842, MX = 56;
const map: Record<string, string> = { '₹': 'INR ', '–': '\x96', '—': '\x97', '’': '\x92', '‘': '\x91', '“': '\x93', '”': '\x94' };
const enc = (s: string) => String(s).replace(/[₹–—’‘“”]/g, (c) => map[c]).replace(/[^\x20-\xff]/g, '?').replace(/[\\()]/g, '\\$&');
const wide = (s: string, size: number, k: number) => [...s].reduce((n, ch) => n + (/[ilj.,'|! ftI]/.test(ch) ? 0.29 : /[mwMW]/.test(ch) ? 0.86 : /[A-Z]/.test(ch) ? 0.7 : 0.53), 0) * size * k;
function wrap(text: string, size: number, max: number, k = 1): string[] {
  const out: string[] = []; let line = '';
  for (const w of String(text).split(/\s+/)) {
    const t = line ? line + ' ' + w : w;
    if (wide(t, size, k) > max && line) { out.push(line); line = w; } else line = t;
  }
  return line ? [...out, line] : out;
}
/** blocks: ['h', text] | ['p', text] | ['li', text] | ['check', text] */
export type Block = ["h" | "p" | "li" | "check", string];
export function makePdf(title: string, subtitle: string, blocks: Block[], footer: string[]): Buffer {
  const pages: string[][] = []; let ops: string[] = [], y = 0;
  const text = (s: string, x: number, yy: number, font: string, size: number, col: string) => ops.push(`BT ${col} rg /${font} ${size} Tf ${x} ${yy} Td (${enc(s)}) Tj ET`);
  const SLATE = '0.2 0.27 0.29', MIST = '0.886 0.925 0.914', GOLD = '0.82 0.70 0.42', GREY = '0.33 0.39 0.41';
  const page = () => { ops = []; pages.push(ops); y = H - 72; };
  page();
  ops.push(`${MIST} rg 0 ${H - 300} ${W} 300 re f`, `${GOLD} rg 0 ${H - 306} ${W} 6 re f`);
  // Building mark, simplified from the logo's towers
  ops.push(`${GOLD} RG 4 w ${MX} ${H - 130} m ${MX} ${H - 84} l ${MX + 16} ${H - 76} l ${MX + 16} ${H - 130} l S ${MX + 16} ${H - 130} m ${MX + 16} ${H - 58} l ${MX + 34} ${H - 46} l ${MX + 34} ${H - 130} l S ${MX + 34} ${H - 92} m ${MX + 50} ${H - 100} l ${MX + 50} ${H - 130} l S`);
  text('BLP Luxury Projects', MX + 66, H - 122, 'F1', 20, SLATE);
  let ty = H - 200;
  for (const s of wrap(title, 38, W - 2 * MX, 0.9)) { text(s, MX, ty, 'F1', 38, SLATE); ty -= 42; }
  text(subtitle, MX, ty + 4, 'F2', 13, GREY);
  y = H - 356;
  const need = (n: number) => { if (y - n < 70) page(); };
  for (const [kind, s] of blocks) {
    if (kind === 'h') { need(70); y -= 14; text(s, MX, y, 'F1', 19, SLATE); y -= 24; continue; }
    const ind = kind === 'p' ? 0 : 20, lines = wrap(s, 11, W - 2 * MX - ind);
    need(lines.length * 16 + 6);
    if (kind === 'li') ops.push(`${GOLD} rg ${MX} ${y + 2} 6 6 re f`);
    if (kind === 'check') ops.push(`${SLATE} RG 1 w ${MX} ${y - 1} 10 10 re S`);
    for (const s2 of lines) { text(s2, MX + ind, y, 'F2', 11, GREY); y -= 16; }
    y -= 7;
  }
  pages.forEach((p, i) => { ops = p; footer.forEach((l, n) => text(l, MX, 36 + (footer.length - 1 - n) * 13, 'F2', 9, GREY)); text(`Page ${i + 1} of ${pages.length}`, W - MX - 54, 36, 'F2', 9, GREY); });
  const objs = ['<< /Type /Catalog /Pages 2 0 R >>', `<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_, i) => `${6 + i * 2} 0 R`).join(' ')}] >>`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Times-Bold /Encoding /WinAnsiEncoding >>', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
    `<< /Title (${enc(title)}) /Author (BLP Luxury Projects) >>`];
  pages.forEach((p, i) => {
    const s = p.join('\n');
    objs.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${7 + i * 2} 0 R >>`, `<< /Length ${Buffer.byteLength(s, 'latin1')} >>\nstream\n${s}\nendstream`);
  });
  let out = '%PDF-1.4\n'; const at: number[] = [];
  objs.forEach((o, i) => { at.push(out.length); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
  const x = out.length;
  out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${at.map((n) => String(n).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<< /Size ${objs.length + 1} /Root 1 0 R /Info 5 0 R >>\nstartxref\n${x}\n%%EOF`;
  return Buffer.from(out, 'latin1');
}
