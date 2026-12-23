// Turns the six stock clips in source/clips into the scroll film.   node tools/film.mjs [wide|tall]
// Each clip is trimmed, number plates are softened, then the clips are dissolved together, cut into
// webp frames and packed into one file. Rough frames go first so the film can play before it has all arrived.
// File layout: count, then [frame number, size] for each picture (32-bit), then the pictures.
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
const root = path.resolve(import.meta.dirname, '..'), src = f => path.join(root, 'source/clips', f + '.mp4');
const FADE = 6, FPS = 25;

// from/to in seconds, n = frames kept, pan = where the phone crop looks, as [second, x] pairs on the 1920px frame
const CUT = [
  { clip: 'sto', from: 0, to: 4.98, n: 52, pan: [[0, 1200], [1.6, 1130], [5, 300]], fix: "delogo=x=694:y=822:w=382:h=50,split[a][b];[b]crop=150:110:1770:560,gblur=sigma=16[c];[a][c]overlay=1770:560:enable='lt(t,1.9)'" },
  { clip: 'headlight', from: 0, to: 6.9, n: 32, pan: [[0, 720], [7, 690]] },
  { clip: 'cockpit', from: .2, to: 6.6, n: 27, pan: [[0, 570], [7, 570]] },
  { clip: 'bentley', from: 0, to: 8.6, n: 42, pan: [[0, 90], [9, 190]] },
  { clip: 'aventador', from: .15, to: 8.7, n: 56, pan: [[0, 1312], [1.2, 1200], [2.2, 560], [5, 700], [7, 900], [9, 1312]] },
  { clip: 'ferrari', from: 0, to: 8.1, n: 52, pan: [[0, 380], [3, 430], [8, 420]] },
  { clip: 'ferrari', from: 12.1, to: 13.2, n: 17, pan: [[0, 420], [13.3, 420]] }
];
const lerp = pan => pan.slice(1).reduceRight((rest, [t1, x1], i) => { const [t0, x0] = pan[i]; return `if(lt(t,${t1}),${x0}+(${x1 - x0})*(t-${t0})/${t1 - t0},${rest})`; }, String(pan.at(-1)[1]));

for (const kind of process.argv[2] ? [process.argv[2]] : ['wide', 'tall']) {
  const out = path.join(root, 'out', kind); fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
  const parts = CUT.map((c, i) => {
    const slow = c.n / FPS / (c.to - c.from), shape = kind === 'wide' ? 'scale=1280:720:flags=lanczos' : `crop=608:1080:x='min(1312,max(0,${lerp(c.pan)}))':y=0,scale=560:994:flags=lanczos`;
    return `[${i}:v]${c.fix ? c.fix + ',' : ''}${shape},trim=${c.from}:${c.to},setpts=(PTS-STARTPTS)*${slow.toFixed(5)},fps=${FPS},trim=end_frame=${c.n},settb=1/${FPS},format=yuv420p[v${i}]`;
  });
  let last = 'v0', len = CUT[0].n; const join = CUT.slice(1).map((c, i) => { const s = `[${last}][v${i + 1}]xfade=transition=fade:duration=${FADE / FPS}:offset=${(len - FADE) / FPS}[x${i}]`; len += c.n - FADE; last = 'x' + i; return s; });
  execFileSync('ffmpeg', ['-v', 'error', '-y', ...CUT.flatMap(c => ['-i', src(c.clip)]), '-filter_complex', [...parts, ...join].join(';'), '-map', `[${last}]`, '-c:v', 'libwebp', '-quality', kind === 'wide' ? '74' : '68', '-compression_level', '5', '-f', 'image2', path.join(out, '%03d.webp')], { stdio: 'inherit' });

  const files = fs.readdirSync(out).sort().map(f => path.join(out, f)), pics = files.map(f => fs.readFileSync(f)), seen = new Set(), list = [];
  for (const step of [8, 4, 2, 1]) for (let i = 0; i < pics.length; i += step) if (!seen.has(i)) { seen.add(i); list.push(i); }
  const head = Buffer.alloc(4 + list.length * 8); head.writeUInt32LE(list.length, 0);
  list.forEach((i, k) => { head.writeUInt32LE(i, 4 + k * 8); head.writeUInt32LE(pics[i].length, 8 + k * 8); });
  const all = Buffer.concat([head, ...list.map(i => pics[i])]); fs.writeFileSync(path.join(root, 'public/film', kind + '.bin'), all);
  let at = 0; console.log(kind, pics.length, 'frames', (all.length / 1048576).toFixed(2) + ' MB', 'chapters start at', CUT.map(c => { const s = at; at += c.n - FADE; return s; }).join(' '));
}
