// Prepares the car photos: softens number plates, then writes a small and a large webp of each.   node tools/photos.mjs [name]
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
const root = path.resolve(import.meta.dirname, '..'), out = path.join(root, 'public/img');
// plates: [x, y, width, height] on the 2000px wide source. top: where the 4:5 crop starts, as a share of the spare height
const PHOTOS = {
  svj: { plates: [[1640, 1500, 134, 118]], top: .5 }, g63: { plates: [[430, 1648, 240, 86]] }, f8: { top: .5 }, lc: { plates: [[776, 1618, 180, 88]], top: .55 },
  m4: {}, gt3: {}, turbo: { top: .45 }, amg: {}, lx: { wide: true }, r8: { top: .5 }, rr: { plates: [[1204, 2184, 204, 76]], top: .8 }, lcwide: { full: true, plates: [[784, 798, 186, 92]] }
};
const run = (...a) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...a], { stdio: 'inherit' });
for (const [name, p] of Object.entries(PHOTOS)) {
  if (process.argv[2] && process.argv[2] !== name) continue;
  const src = path.join(root, 'source/photos', name + '.jpg'); let f = '[0:v]null[p0]';
  (p.plates || []).forEach(([x, y, w, h], i) => { f += `;[p${i}]split[a${i}][b${i}];[b${i}]crop=${w}:${h}:${x}:${y},gblur=sigma=${Math.round(h / 3)}:steps=3,format=yuva444p,geq=lum='p(X,Y)':cb='p(X,Y)':cr='p(X,Y)':a='255*min(1,min(min(X,W-1-X),min(Y,H-1-Y))/12)'[c${i}];[a${i}][c${i}]overlay=${x}:${y}[p${i + 1}]`; });
  const last = `[p${(p.plates || []).length}]`, make = (crop, size, q, to) => run('-i', src, '-filter_complex', `${f};${last}${crop}scale=${size}:flags=lanczos[o]`, '-map', '[o]', '-frames:v', '1', '-c:v', 'libwebp', '-quality', q, '-compression_level', '6', path.join(out, to));
  if (p.full) { make('', '1920:-2', '76', name + '.webp'); make("crop=ih*.62:ih:(iw-iw*.62*ih/iw)*.42:0,", '900:-2', '74', name + '-tall.webp'); }
  else { const crop = p.wide ? '' : `crop=iw:iw*1.25:0:(ih-iw*1.25)*${p.top ?? 0},`; make(crop, p.wide ? '1080:-2' : '760:-2', '76', name + '.webp'); make(crop, p.wide ? '1600:-2' : '1280:-2', '78', name + '-l.webp'); }
  console.log(name, fs.readdirSync(out).filter(x => x.startsWith(name + '.') || x.startsWith(name + '-')).map(x => x + ' ' + Math.round(fs.statSync(path.join(out, x)).size / 1024) + 'KB').join('  '));
}
