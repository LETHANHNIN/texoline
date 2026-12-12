const n=`// Phiếu trắc nghiệm Sang Math OMR: in phiếu chính thức và chấm bằng đúng công cụ cham_pdf.mjs.
// Bài quét và danh sách lớp chỉ nằm trong thư mục tạm trên máy, xoá ngay sau khi chấm.
import { access, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
export const OMR_DIR = resolve(process.env.SANG_OMR_DIR || join(HERE, '../../sang-math-omr'));
const SHEET_ID = /^(12-4-6ngang|thptqg-toan|new-\\d{1,2}-\\d{1,2}-\\d{1,2}-a[45])$/;
const FILE_NAME = { 'thptqg-toan': 'thptqg-toan-2025' };
const exists = (p) => access(p).then(() => true, () => false);
const refuse = (message, status = 400) => Object.assign(new Error(message), { status });

export async function omrStatus(run) {
  const grader = await exists(join(OMR_DIR, 'cham_pdf.mjs'));
  const puppeteer = grader && ((await exists(join(OMR_DIR, '../node_modules/puppeteer'))) || (await exists(join(OMR_DIR, 'node_modules/puppeteer'))));
  return { sheets: await exists(join(OMR_DIR, 'templates')), typst: (await run('typst', ['--version'], tmpdir(), 10_000)).code === 0, grade: !!puppeteer };
}

/** PDF của một mẫu phiếu chính thức, giữ nguyên bố cục (toạ độ ô tô thuộc về mẫu). */
export async function omrSheet({ id } = {}, run) {
  if (typeof id !== 'string' || !SHEET_ID.test(id)) throw refuse('Không có mẫu phiếu này');
  const base = join(OMR_DIR, 'templates', FILE_NAME[id] ?? id);
  const dir = await mkdtemp(join(tmpdir(), 'sang-tex-omr-'));
  try {
    if (await exists(\`\${base}.typ\`)) {
      const out = join(dir, 'phieu.pdf');
      const r = await run('typst', ['compile', '--root', OMR_DIR, \`\${base}.typ\`, out], dir, 60_000);
      if (r.code === 0) return { ok: true, pdf: (await readFile(out)).toString('base64') };
      if (!(await exists(\`\${base}.pdf\`))) return { ok: false, pdf: null, error: r.code === -1 ? 'Máy chưa cài Typst (brew install typst) và chưa có sẵn PDF của phiếu này.' : r.out.slice(-1500) };
    }
    if (!(await exists(\`\${base}.pdf\`))) throw refuse('Không tìm thấy mẫu phiếu trong sang-math-omr', 404);
    return { ok: true, pdf: (await readFile(\`\${base}.pdf\`)).toString('base64') };
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

const decimal = (x) => (Number.isFinite(x) && x >= 0 && x <= 100 ? String(x) : null);

/** Chấm file PDF bài quét cả lớp: trả về phiếu trả bài và bảng điểm. */
export async function omrGrade({ pdf, key, sheet, title = '', roster = '', scale } = {}, run) {
  if (typeof sheet !== 'string' || !SHEET_ID.test(sheet)) throw refuse('Không có mẫu phiếu này');
  if (typeof pdf !== 'string' || !pdf) throw refuse('Thiếu file PDF bài quét');
  const bytes = Buffer.from(pdf, 'base64');
  if (bytes.subarray(0, 5).toString('latin1') !== '%PDF-') throw refuse('File bài quét không phải PDF');
  if (!key?.keys || !Object.keys(key.keys).length) throw refuse('Thiếu đáp án');
  const dir = await mkdtemp(join(tmpdir(), 'sang-tex-cham-'));
  try {
    await writeFile(join(dir, 'bai-quet.pdf'), bytes);
    await writeFile(join(dir, 'dap-an.json'), JSON.stringify(key));
    const args = [join(OMR_DIR, 'cham_pdf.mjs'), '--pdf', join(dir, 'bai-quet.pdf'), '--key', join(dir, 'dap-an.json'), '--template', sheet,
      '--title', String(title).replace(/^-+/, '').slice(0, 120) || 'Chấm từ S.Tex', '--out', join(dir, 'tra-bai.pdf'), '--csv', join(dir, 'bang-diem.csv')];
    if (String(roster).trim()) { await writeFile(join(dir, 'lop.csv'), String(roster)); args.push('--roster', join(dir, 'lop.csv')); }
    if (scale) {
      const mcq = decimal(scale.mcq), tln = decimal(scale.tln), tf = Array.isArray(scale.tf) && scale.tf.length === 4 ? scale.tf.map(decimal) : null;
      if (mcq === null || tln === null || !tf || tf.includes(null)) throw refuse('Thang điểm không hợp lệ');
      args.push('--mcq', mcq, '--tf', tf.join(','), '--tln', tln);
    }
    const r = await run(process.execPath, args, dir, 30 * 60_000);
    const log = r.out.replaceAll(\`\${dir}/\`, '').slice(-20_000);
    if (r.code !== 0) return { ok: false, log: r.timedOut ? 'Quá thời gian chấm.' : log };
    return { ok: true, log, pdf: (await readFile(join(dir, 'tra-bai.pdf'))).toString('base64'), csv: await readFile(join(dir, 'bang-diem.csv'), 'utf8') };
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}
`,e=`// Khác biệt giữa macOS, Windows, Linux và giữa TeX Live với MiKTeX, gom về một chỗ.
import { posix, win32 } from 'node:path';

const YEARS = [2027, 2026, 2025, 2024, 2023, 2022];

/** Những nơi TeX thường được cài: mở web bằng cách nhấp đúp thì PATH của hệ thống hay thiếu. */
export function texFolders(platform, env = {}, home = '') {
  if (platform === 'win32') {
    const j = win32.join;
    const miktex = [env.LOCALAPPDATA && j(env.LOCALAPPDATA, 'Programs', 'MiKTeX'), j(env.ProgramFiles || 'C:\\\\Program Files', 'MiKTeX'), home && j(home, 'AppData', 'Local', 'Programs', 'MiKTeX')];
    return [...new Set([
      ...miktex.filter(Boolean).map((d) => j(d, 'miktex', 'bin', 'x64')),
      ...YEARS.flatMap((y) => [\`C:\\\\texlive\\\\\${y}\\\\bin\\\\windows\`, \`C:\\\\texlive\\\\\${y}\\\\bin\\\\win32\`]),
    ])];
  }
  if (platform === 'darwin') return ['/Library/TeX/texbin', '/usr/local/bin', '/opt/homebrew/bin', '/usr/bin', home && posix.join(home, 'bin')].filter(Boolean);
  return [...YEARS.map((y) => \`/usr/local/texlive/\${y}/bin/x86_64-linux\`), '/usr/local/bin', '/usr/bin', home && posix.join(home, 'bin')].filter(Boolean);
}

/** Biến môi trường cho tiến trình con: PATH có đủ chỗ cài TeX (trên Windows tên biến có thể là "Path"). */
export function texEnv(platform, env, home, extra = {}) {
  const out = { ...env };
  let current = '';
  for (const key of Object.keys(out)) if (key.toUpperCase() === 'PATH') { current ||= out[key]; delete out[key]; }
  const sep = platform === 'win32' ? ';' : ':';
  out.PATH = [...new Set([...String(current ?? '').split(sep), ...texFolders(platform, env, home)])].filter(Boolean).join(sep);
  // openin/openout = p: TeX Live không đọc/ghi ra ngoài thư mục làm việc bằng đường dẫn tuyệt đối. MiKTeX không đọc hai biến này.
  return { ...out, openin_any: 'p', openout_any: 'p', max_print_line: '10000', ...extra };
}

/** 'miktex' | 'texlive' | '' theo dòng đầu của \`pdflatex --version\`. */
export const distribution = (versionLine) => (/miktex/i.test(versionLine ?? '') ? 'miktex' : /tex\\s*live|mactex|web2c|pdftex/i.test(versionLine ?? '') ? 'texlive' : '');

/** Cờ lệnh cho một lượt biên dịch. MiKTeX dùng tên cờ khác và có thể tự cài gói còn thiếu. */
export function engineArgs(dist, main, { synctex = false, halt = false, format = '', install = true } = {}) {
  if (dist === 'miktex') {
    return [...(format ? [\`--undump=\${format}\`] : []), '--interaction=nonstopmode', '--c-style-errors', '--disable-write18',
      install ? '--enable-installer' : '--disable-installer', ...(halt ? ['--halt-on-error'] : []), ...(synctex ? ['--synctex=1'] : []), main];
  }
  return [...(format ? [\`-fmt=\${format}\`] : []), '-interaction=nonstopmode', '-file-line-error', '-no-shell-escape',
    ...(halt ? ['-halt-on-error'] : []), ...(synctex ? ['-synctex=1'] : []), main];
}

/** Cờ lệnh đóng gói phần mở đầu thành format bằng mylatexformat. */
export function formatArgs(dist, job, main, { install = true } = {}) {
  const flags = dist === 'miktex'
    ? ['--initialize', '--interaction=nonstopmode', '--halt-on-error', '--disable-write18', install ? '--enable-installer' : '--disable-installer', \`--job-name=\${job}\`]
    : ['-ini', '-interaction=nonstopmode', '-halt-on-error', '-no-shell-escape', \`-jobname=\${job}\`];
  return [...flags, '&pdflatex', 'mylatexformat.ltx', main];
}
`,t=`// Xử lý phần mở đầu, dùng chung cho máy chủ và trình duyệt (không phụ thuộc Node).

/** Phần mở đầu (trước \\begin{document} không bị chú thích); null nếu không có. */
export function preambleOf(tex) {
  const m = /^[^%\\n]*\\\\begin\\{document\\}/m.exec(tex);
  return m ? tex.slice(0, m.index) : null;
}

/** Lệnh phải chạy lại ở mỗi lần biên dịch (khung \\createbox của ex_test hỏng nếu bị đóng gói). */
const AFTER_DUMP = /^[ \\t]*\\\\(createbox|sangkhungcau)(?![a-zA-Z])/m;
const MARK = '\\\\csname endofdump\\\\endcsname';

/**
 * Chia phần mở đầu: \`dumped\` là phần đóng gói được. Nếu cần dừng sớm, \`source\` được chèn mốc
 * endofdump trên cùng dòng nên số dòng (lỗi, SyncTeX) không đổi.
 */
export function splitDump(source) {
  const preamble = preambleOf(source);
  if (preamble === null) return null;
  const own = /^[^%\\n]*(\\\\endofdump|\\\\csname endofdump\\\\endcsname)/m.exec(preamble);
  if (own) return { source, dumped: preamble.slice(0, own.index) };
  const at = AFTER_DUMP.exec(preamble)?.index;
  return at === undefined ? { source, dumped: preamble } : { source: source.slice(0, at) + MARK + source.slice(at), dumped: preamble.slice(0, at) };
}

/**
 * Những thứ không "đóng gói" được: mở file ghi/đọc ngay ở phần mở đầu (luồng file không nằm trong format),
 * hoặc nạp thêm file .tex ở phần mở đầu (đổi file đó thì format cũ sai mà không biết).
 */
export function canPrecompile(preamble, userStyles = []) {
  const text = [preamble, ...userStyles].join('\\n').replace(/(^|[^\\\\])%.*$/gm, '$1');
  if (/\\\\(openout|openin|Opensolutionfile|immediate\\s*\\\\write\\s*(?!18))/.test(text)) return false;
  if (/\\\\(input|include|InputIfFileExists)\\s*\\{(?![^}]*\\.(sty|def|cfg|tikz))/.test(preamble.replace(/(^|[^\\\\])%.*$/gm, '$1'))) return false;
  return !/\\\\usepackage(\\[[^\\]]*\\])?\\{[^}]*\\b(minted|fontspec|unicode-math|luacode|pythontex|sagetex)\\b/.test(text);
}
`,r=`// Máy chủ cục bộ của S.Tex: phục vụ web và biên dịch LaTeX bằng TeX Live hoặc MiKTeX trên máy (macOS, Windows, Linux).
// Chỉ nghe trên 127.0.0.1, không phụ thuộc thư viện ngoài.
import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { createHash, randomUUID } from 'node:crypto';
import { rmSync } from 'node:fs';
import { mkdtemp, mkdir, readFile, writeFile, rm, stat, copyFile, access, readdir, realpath } from 'node:fs/promises';
import { homedir, tmpdir, cpus } from 'node:os';
import { delimiter, dirname, extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { omrGrade, omrSheet, omrStatus } from './omr.mjs';
import { auxState, clearAux, prepareFormat, refuse } from './turbo.mjs';
import { canPrecompile, preambleOf, splitDump } from './preamble.mjs';
import { parseLog, RERUN } from './texlog.mjs';
import { distribution, engineArgs, formatArgs, texEnv } from './platform.mjs';

export { parseLog };

const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = resolve(HERE, '../web/dist');
const TEX_DIR = resolve(HERE, '../tex');
const STY = join(TEX_DIR, 'ex_test.sty');
const MAX_BODY = 48 * 1024 * 1024;
const TIMEOUT = 120_000;
const ENGINES = { pdflatex: '-pdf', xelatex: '-pdfxe' };
const WINDOWS = process.platform === 'win32';
// MiKTeX tự cài gói còn thiếu khi biên dịch; đặt SANG_TEX_MIKTEX_INSTALL=0 để tắt.
const INSTALL = process.env.SANG_TEX_MIKTEX_INSTALL !== '0';
const ALLOWED_EXT = new Set(['.tex', '.sty', '.cls', '.png', '.jpg', '.jpeg', '.pdf', '.eps', '.csv', '.dat', '.txt', '.bib', '.def', '.cfg', '.clo', '.fd']);
/** Đường dẫn file hợp lệ: tương đối, không "..", không file ẩn, đuôi cho phép. */
export function safeName(name) {
  if (typeof name !== 'string' || !name || name.length > 180) return null;
  if (name.startsWith('/') || name.includes('\\\\') || name.includes('\\0')) return null;
  const parts = name.split('/');
  if (parts.some((p) => !p || p === '..' || p.startsWith('.') || p.startsWith('-'))) return null;
  if (/latexmkrc/i.test(name) || !ALLOWED_EXT.has(extname(name).toLowerCase())) return null;
  return name;
}

/** Dừng cả cây tiến trình (latexmk gọi pdflatex): Windows không có nhóm tiến trình kiểu Unix. */
function killTree(child) {
  try {
    if (WINDOWS) spawn('taskkill', ['/pid', String(child.pid), '/T', '/F'], { windowsHide: true }).on('error', () => child.kill());
    else process.kill(-child.pid, 'SIGKILL');
  } catch { /* đã thoát */ }
}

function run(cmd, args, cwd, timeout = TIMEOUT) {
  return new Promise((done) => {
    const child = spawn(cmd, args, { cwd, detached: !WINDOWS, windowsHide: true, env: texEnv(process.platform, process.env, homedir()) });
    let out = '';
    const keep = (d) => { out = (out + d).slice(-400_000); };
    child.stdout.on('data', keep);
    child.stderr.on('data', keep);
    let timedOut = false;
    const timer = setTimeout(() => { timedOut = true; killTree(child); }, timeout);
    const end = (code, extra = '') => { clearTimeout(timer); done({ code, out: (out + extra).replace(/\\r\\n/g, '\\n'), timedOut }); };
    child.on('error', (e) => end(-1, String(e)));
    child.on('close', (code) => end(code));
  });
}

const exists = (p) => access(p).then(() => true, () => false);

async function writeJob(dir, files) {
  for (const f of files) {
    const name = safeName(f.name);
    if (!name) throw new HttpError(400, \`Tên file không được phép: \${String(f.name).slice(0, 80)}\`);
    const path = join(dir, name);
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, f.base64 !== undefined ? Buffer.from(String(f.base64), 'base64') : String(f.content ?? ''));
  }
  // Gói đi kèm (ex_test, sangtex…) được chép vào, trừ khi người dùng gửi bản riêng cùng tên.
  for (const sty of await readdir(TEX_DIR)) {
    if (sty.endsWith('.sty') && !files.some((f) => f.name === sty)) await copyFile(join(TEX_DIR, sty), join(dir, sty));
  }
}

class HttpError extends Error { constructor(status, message) { super(message); this.status = status; } }

// Mỗi bài đang soạn có một thư mục làm việc giữ lại giữa các lần biên dịch: file phụ trợ còn đó nên
// thường chỉ cần một lượt TeX, và SyncTeX nhảy qua lại được giữa PDF và mã nguồn.
const jobs = new Map(); // id → { dir, pdf, session, written, queue }
const MAX_JOBS = 5;
async function workspace(session) {
  for (const [id, job] of jobs) {
    if (job.session !== session) continue;
    jobs.delete(id);
    jobs.set(id, job); // dùng gần nhất xếp cuối
    return { id, job };
  }
  const id = randomUUID();
  const job = { dir: await realpath(await mkdtemp(join(tmpdir(), 'sang-tex-ws-'))), pdf: '', session, written: new Set(), queue: Promise.resolve() };
  jobs.set(id, job);
  while (jobs.size > MAX_JOBS) {
    const [old, gone] = jobs.entries().next().value;
    jobs.delete(old);
    await gone.queue.catch(() => {});
    await rm(gone.dir, { recursive: true, force: true });
  }
  return { id, job };
}
process.on('exit', () => { for (const j of jobs.values()) rmSync(j.dir, { recursive: true, force: true }); });
for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, () => process.exit(0));

/** to = 'source': (trang, x, y theo điểm PDF từ góc trên trái) → (file, dòng). to = 'pdf': ngược lại. */
export async function synctex({ job, to, page, x, y, file, line }) {
  const j = jobs.get(job);
  if (!j) throw new HttpError(404, 'Bản PDF này đã cũ, hãy biên dịch lại');
  if (to === 'source') {
    if (![page, x, y].every(Number.isFinite)) throw new HttpError(400, 'Yêu cầu không hợp lệ');
    const r = await run('synctex', ['edit', '-o', \`\${Math.trunc(page)}:\${x.toFixed(2)}:\${y.toFixed(2)}:\${j.pdf}\`], j.dir, 15_000);
    const input = /^Input:(.*)$/m.exec(r.out)?.[1]?.trim();
    const found = Number(/^Line:(\\d+)$/m.exec(r.out)?.[1]);
    if (!input || !found) return { file: null, line: 0 };
    const real = await realpath(input).catch(() => input);
    return { file: real.startsWith(j.dir + sep) ? real.slice(j.dir.length + 1).split(sep).join('/') : real.split(/[\\\\/]/).pop(), line: found };
  }
  if (to !== 'pdf' || !safeName(file) || !Number.isInteger(line) || line < 1) throw new HttpError(400, 'Yêu cầu không hợp lệ');
  // Dòng trống hay dòng lệnh không in ra gì: thử các dòng lân cận.
  for (const step of [0, 1, -1, 2, -2, 3, -3, 4, 5, 6, 8]) {
    if (line + step < 1) continue;
    const r = await run('synctex', ['view', '-i', \`\${line + step}:0:./\${file}\`, '-o', j.pdf], j.dir, 15_000);
    const rects = [...r.out.matchAll(/^Page:(\\d+)\\r?\\nx:[^\\n]*\\ny:[^\\n]*\\nh:([-\\d.]+)\\nv:([-\\d.]+)\\nW:([-\\d.]+)\\nH:([-\\d.]+)/gm)]
      .map((m) => ({ page: +m[1], x: +m[2], y: +m[3] - +m[5], w: +m[4], h: +m[5] }));
    if (rects.length) {
      const first = rects[0].page;
      return { rects: rects.filter((q) => q.page === first).slice(0, 12), line: line + step };
    }
  }
  return { rects: [], line };
}

const trusted = new Set();

/** Công cụ TeX có trên máy: tra một lần. */
let toolsCache = null;
function tools() {
  return (toolsCache ??= (async () => {
    const probe = async (cmd, args = ['--version']) => {
      const r = await run(cmd, args, tmpdir(), 60_000);
      return r.code === 0 ? r.out.split('\\n').find((l) => l.trim()) ?? 'ok' : null;
    };
    const [latexmk, pdflatex, xelatex, cairo] = await Promise.all([probe('latexmk', ['-norc', '-v']), probe('pdflatex'), probe('xelatex'), probe('pdftocairo', ['-v'])]);
    const dist = distribution(pdflatex);
    // MiKTeX cần Perl cho latexmk và dùng cờ khác: tự chạy các lượt TeX cho chắc.
    const found = { latexmk: !!latexmk && dist !== 'miktex' && process.env.SANG_TEX_NO_LATEXMK !== '1', pdflatex, xelatex, figures: !!cairo, dist };
    if (!pdflatex) setTimeout(() => { toolsCache = null; }, 5000).unref(); // người dùng có thể vừa cài TeX
    return found;
  })());
}
/** Format chỉ dùng được với đúng bản pdfTeX đã tạo ra nó. */
const engineId = async () => (await tools()).pdflatex ?? '';
const buildFormat = async (dir, main, preamble) => {
  const { dist } = await tools();
  return prepareFormat({ run, dir, main, preamble, engineId: await engineId(), args: (job) => formatArgs(dist, job, main, { install: INSTALL }) });
};

async function readResult(dir, base, r, timeoutMs) {
  const log = (await readFile(join(dir, \`\${base}.log\`), 'utf8').catch(() => r.out)).replace(/\\r\\n/g, '\\n');
  const pdfPath = join(dir, \`\${base}.pdf\`);
  const pdf = (await exists(pdfPath)) ? (await readFile(pdfPath)).toString('base64') : null;
  const { errors, warnings } = parseLog(log);
  if (r.timedOut) errors.unshift({ file: '', line: 0, message: \`Quá \${timeoutMs / 1000} giây — thường do thiếu ngoặc khiến TeX lặp vô hạn\` });
  if (!pdf && !errors.length) errors.push({ file: '', line: 0, message: r.out.trim().split('\\n').slice(-3).join(' ') || 'Không tạo được PDF' });
  return { ok: !!pdf && !errors.length, pdf, errors, warnings, log: log.slice(-60_000) };
}

/** Chạy engine tới khi file phụ trợ ổn định; dùng khi không có latexmk (thường gặp trên Windows). */
async function passes(dir, main, base, engine, options, maxPasses) {
  const { dist } = await tools();
  let result;
  let count = 0;
  while (count < maxPasses) {
    const before = await auxState(dir, base);
    await rm(join(dir, \`\${base}.pdf\`), { force: true });
    const r = await run(engine, engineArgs(dist, main, { ...options, install: INSTALL }), dir);
    count++;
    result = await readResult(dir, base, r, TIMEOUT);
    if (r.timedOut || result.errors.length) break;
    if (count === 1 && /\\\\bibdata\\{/.test(await readFile(join(dir, \`\${base}.aux\`), 'utf8').catch(() => ''))) { await run('bibtex', [base], dir, 60_000); maxPasses++; continue; }
    if (before === (await auxState(dir, base)) && !RERUN.test(result.log)) break;
  }
  return { ...result, passes: count };
}

async function fullBuild(dir, main, base, engine, synctexOn) {
  if (!(await tools()).latexmk) return { ...(await passes(dir, main, base, engine, { synctex: synctexOn }, 4)), mode: 'full' };
  await rm(join(dir, \`\${base}.pdf\`), { force: true });
  const r = await run('latexmk', ['-norc', ENGINES[engine], '-g', '-interaction=nonstopmode', '-file-line-error', '-latexoption=-no-shell-escape', ...(synctexOn ? ['-synctex=1'] : []), '-f', main], dir);
  return { ...(await readResult(dir, base, r, TIMEOUT)), mode: 'full' };
}

/** Một đến ba lượt pdflatex với format đã nạp sẵn. null = không áp dụng được, hãy biên dịch đầy đủ. */
async function turboBuild(dir, main, base, source, files, synctexOn, maxPasses) {
  const split = splitDump(source);
  const bundled = new Set(await readdir(TEX_DIR));
  const own = files.filter((f) => /\\.(sty|cls)$/.test(f.name) && !bundled.has(f.name)).map((f) => f.content ?? Buffer.from(String(f.base64 ?? ''), 'base64').toString('utf8'));
  if (!split || !canPrecompile(split.dumped, own)) return null;
  if (split.source !== source) await writeFile(join(dir, main), split.source);
  const format = await buildFormat(dir, main, split.dumped);
  if (!format) return null;
  const result = await passes(dir, main, base, 'pdflatex', { synctex: synctexOn, format: format.name }, maxPasses);
  return { ...result, mode: 'turbo', key: format.key, built: format.built };
}

export async function compile({ main, files, engine = 'pdflatex', keep = false, session, turbo = false, quick = false }) {
  if (!ENGINES[engine]) throw new HttpError(400, 'Trình biên dịch không hỗ trợ');
  if (!safeName(main) || !main.endsWith('.tex') || !Array.isArray(files) || files.length > 400) throw new HttpError(400, 'Yêu cầu không hợp lệ');
  if (session !== undefined && !(typeof session === 'string' && /^[\\w:.-]{1,80}$/.test(session))) throw new HttpError(400, 'Mã phiên không hợp lệ');
  const space = keep || session ? await workspace(session ?? randomUUID()) : null;
  const dir = space ? space.job.dir : await mkdtemp(join(tmpdir(), 'sang-tex-'));
  const work = async () => {
    const started = Date.now();
    await writeJob(dir, files);
    if (space) {
      // Tệp đính kèm đã gỡ khỏi bài thì xoá khỏi thư mục, kẻo bài vẫn "thấy" file cũ.
      const now = new Set(files.map((f) => f.name));
      for (const old of space.job.written) if (!now.has(old)) await rm(join(dir, old), { force: true });
      space.job.written = now;
    }
    const base = main.replace(/\\.tex$/, '').split('/').pop();
    let result = null;
    if (turbo && engine === 'pdflatex') {
      const source = files.find((f) => f.name === main)?.content ?? '';
      result = await turboBuild(dir, main, base, source, files, keep, quick ? 1 : 3);
      const timedOut = result?.errors.some((e) => e.message.startsWith('Quá '));
      if (result && result.errors.length && !timedOut && !trusted.has(result.key)) {
        // Lần đầu gặp lỗi với format này: đối chiếu bằng cách biên dịch đầy đủ.
        await clearAux(dir, base);
        const full = await fullBuild(dir, main, base, engine, keep);
        if (full.ok) await refuse(result.key); else trusted.add(result.key);
        result = full;
      } else if (result?.ok) trusted.add(result.key);
    }
    result ??= await fullBuild(dir, main, base, engine, keep);
    // File phụ trợ dở dang sau lỗi có thể làm lần sau lỗi tiếp.
    if (result.errors.length) await clearAux(dir, base);
    if (space) space.job.pdf = \`\${base}.pdf\`;
    const { key, ...out } = result;
    return { ...out, ms: Date.now() - started, job: space && result.pdf && keep ? space.id : null };
  };
  if (!space) {
    try { return await work(); } finally { await rm(dir, { recursive: true, force: true }); }
  }
  // Hai lần biên dịch của cùng một bài không được chạy chồng lên nhau.
  const turn = space.job.queue.catch(() => {}).then(work);
  space.job.queue = turn;
  return turn;
}

/** Tạo sẵn format ở nền để lần biên dịch đầu tiên cũng nhanh. */
export async function warm({ main, files, engine = 'pdflatex' }) {
  if (engine !== 'pdflatex' || !safeName(main) || !Array.isArray(files) || files.length > 400) return { ready: false };
  const dir = await mkdtemp(join(tmpdir(), 'sang-tex-warm-'));
  try {
    await writeJob(dir, files);
    const source = files.find((f) => f.name === main)?.content ?? '';
    const split = splitDump(source);
    if (!split || !canPrecompile(split.dumped)) return { ready: false };
    if (split.source !== source) await writeFile(join(dir, main), split.source);
    return { ready: !!(await buildFormat(dir, main, split.dumped)) };
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

const figureCache = new Map();

/** Dựng một đoạn hình (tikzpicture, bảng…) thành PNG. */
export async function figure({ preamble = '', code, engine = 'pdflatex', files = [] }) {
  if (!ENGINES[engine] || typeof code !== 'string' || code.length > 200_000) throw new HttpError(400, 'Yêu cầu không hợp lệ');
  const key = createHash('sha1').update(JSON.stringify([preamble, code, engine, files])).digest('hex');
  if (figureCache.has(key)) return figureCache.get(key);
  const dir = await mkdtemp(join(tmpdir(), 'sang-tex-fig-'));
  try {
    await writeJob(dir, [...files, { name: 'fig.tex', content: \`\\\\documentclass[12pt,varwidth=17cm,border=4pt]{standalone}\\n\${preamble}\\n\\\\begin{document}\\n\${code}\\n\\\\end{document}\\n\` }]);
    const { dist } = await tools();
    const args = (format) => engineArgs(dist, 'fig.tex', { halt: true, format, install: INSTALL });
    const head = engine === 'pdflatex' ? preambleOf(await readFile(join(dir, 'fig.tex'), 'utf8')) : null;
    const format = head !== null && canPrecompile(head) ? await buildFormat(dir, 'fig.tex', head) : null;
    let r = await run(engine, args(format?.name), dir, 60_000);
    // Format không hợp với đoạn hình này thì dựng lại theo cách thường.
    if (format && r.code !== 0 && !r.timedOut) r = await run(engine, args(), dir, 60_000);
    let result;
    if (r.code === 0 && (await exists(join(dir, 'fig.pdf')))) {
      const pdf = (await readFile(join(dir, 'fig.pdf'))).toString('base64');
      const c = await run('pdftocairo', ['-png', '-singlefile', '-r', '170', 'fig.pdf', 'out'], dir, 30_000);
      if (c.code === 0) result = { ok: true, pdf, png: (await readFile(join(dir, 'out.png'))).toString('base64'), errors: [] };
      // Không có pdftocairo (thường gặp trên Windows): trả PDF để trang web tự đổi sang ảnh/SVG.
      else result = { ok: true, pdf, errors: [] };
    } else {
      const log = await readFile(join(dir, 'fig.log'), 'utf8').catch(() => r.out);
      result = { ok: false, errors: parseLog(log).errors.slice(0, 6) };
    }
    if (figureCache.size > 300) figureCache.delete(figureCache.keys().next().value);
    figureCache.set(key, result);
    return result;
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

// ───────── Kho trên máy: đọc (chỉ đọc) file .tex / .sty trong thư mục dự án của giáo viên ─────────
const SKIP_DIRS = new Set(['node_modules', 'dist', 'build', 'temp_latex', 'scratch', 'src', 'out', '__pycache__']);
const LIB_EXT = new Set(['.tex', '.sty']);

/** Thư mục kho: biến SANG_TEX_LIBRARY (cách nhau dấu : hoặc ; trên Windows), file library.json, mặc định ~/stexgv. */
export async function libraryRoots() {
  let roots = (process.env.SANG_TEX_LIBRARY ?? '').split(delimiter).filter(Boolean);
  if (!roots.length) {
    const cfg = await readFile(resolve(HERE, '../library.json'), 'utf8').then(JSON.parse).catch(() => null);
    roots = Array.isArray(cfg?.roots) ? cfg.roots : [join(homedir(), 'stexgv')];
  }
  const out = [];
  for (const r of roots) {
    const real = await realpath(r.replace(/^~(?=[\\\\/]|$)/, homedir())).catch(() => null);
    if (real && (await stat(real)).isDirectory()) out.push(real);
  }
  return out;
}

async function scan(root, rel, out, depth) {
  if (depth > 7 || out.length >= 4000) return;
  for (const e of await readdir(join(root, rel), { withFileTypes: true }).catch(() => [])) {
    if (e.name.startsWith('.')) continue;
    const path = rel ? \`\${rel}/\${e.name}\` : e.name;
    if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name)) await scan(root, path, out, depth + 1); }
    else if (e.isFile() && LIB_EXT.has(extname(e.name).toLowerCase())) {
      const info = await stat(join(root, path)).catch(() => null);
      if (info && info.size < 4 * 1024 * 1024) out.push({ path, size: info.size });
    }
  }
}

export async function library() {
  const roots = await libraryRoots();
  return Promise.all(roots.map(async (root, id) => {
    const files = [];
    await scan(root, '', files, 0);
    return { id, name: root.split(sep).pop(), root, files };
  }));
}

export async function libraryRead({ root, paths }) {
  const base = (await libraryRoots())[root];
  if (!base || !Array.isArray(paths) || paths.length > 600) throw new HttpError(400, 'Yêu cầu không hợp lệ');
  const files = [];
  let total = 0;
  for (const p of paths) {
    if (typeof p !== 'string' || !LIB_EXT.has(extname(p).toLowerCase())) throw new HttpError(400, 'Chỉ đọc được file .tex và .sty');
    // realpath chặn cả "..", lẫn liên kết tượng trưng trỏ ra ngoài thư mục kho.
    const real = await realpath(resolve(base, p)).catch(() => null);
    if (!real || !real.startsWith(base + sep) || !LIB_EXT.has(extname(real).toLowerCase())) throw new HttpError(403, \`Không được đọc: \${p.slice(0, 120)}\`);
    const data = await readFile(real);
    total += data.length;
    if (total > 40 * 1024 * 1024) throw new HttpError(413, 'Chọn ít file hơn trong một lượt');
    files.push({ path: p, text: data.toString('utf8') });
  }
  return { files };
}

async function status() {
  const found = await tools();
  const sty = await readFile(STY, 'utf8').catch(() => '');
  return { app: 'sang-tex', backend: 'node-parallel', cores: cpus().length || 4, platform: process.platform, ...found, exTest: /ex_test version ([^,]+),/i.exec(sty)?.[1] ?? null };
}

/** Biên dịch song song nhiều mã đề trên đa nhân CPU. */
export async function compileBatch({ jobs }) {
  if (!Array.isArray(jobs) || !jobs.length || jobs.length > 80) throw new HttpError(400, 'jobs phải từ 1..80');
  const workers = Math.max(1, Math.min(cpus().length || 4, 6, jobs.length));
  const results = new Array(jobs.length);
  let cursor = 0;
  await Promise.all(Array.from({ length: workers }, async () => {
    for (;;) {
      const i = cursor++;
      if (i >= jobs.length) break;
      const j = jobs[i];
      try {
        const result = await compile(j);
        results[i] = { id: j.id ?? String(i), result };
      } catch (e) {
        results[i] = { id: j.id ?? String(i), result: { ok: false, pdf: null, errors: [{ file: '', line: 0, message: e.message }], warnings: [], log: '', ms: 0 } };
      }
    }
  }));
  return { results };
}

// Hàng đợi: tối đa 2 lượt biên dịch cùng lúc để máy không bị treo.
let active = 0;
const waiting = [];
async function queued(fn) {
  if (active >= 2) await new Promise((r) => waiting.push(r));
  else active++;
  try { return await fn(); } finally {
    const next = waiting.shift();
    if (next) next(); else active--;
  }
}

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json', '.wasm': 'application/wasm', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.webmanifest': 'application/manifest+json', '.jpg': 'image/jpeg' };

const send = (res, code, body, type = 'application/json', cache = 'no-store') => {
  res.writeHead(code, { 'Content-Type': type, 'X-Content-Type-Options': 'nosniff', 'Cache-Control': cache });
  const payload = type === 'application/json' && !Buffer.isBuffer(body) && !(body instanceof Uint8Array) && typeof body !== 'string'
    ? JSON.stringify(body)
    : body;
  res.end(payload);
};

async function readBody(req, limit = MAX_BODY) {
  const chunks = [];
  let size = 0;
  for await (const c of req) {
    size += c.length;
    if (size > limit) throw new HttpError(413, 'Dữ liệu gửi lên quá lớn');
    chunks.push(c);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch { throw new HttpError(400, 'JSON không hợp lệ'); }
}

// Mỗi lần chỉ chấm một tập bài (mỗi lần mở một trình duyệt ẩn).
let grading = Promise.resolve();
const gradeInTurn = (task) => (grading = grading.then(task, task));

/** Địa chỉ web trực tuyến được phép nhờ máy này biên dịch: chỉ https, hoặc máy cục bộ khi thử. */
export function cleanOrigins(list) {
  return [...new Set((Array.isArray(list) ? list : []).flatMap((o) => {
    try {
      const u = new URL(String(o).trim());
      return u.protocol === 'https:' || (u.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(u.hostname)) ? [u.origin] : [];
    } catch { return []; }
  }))];
}
/** Từ biến SANG_TEX_ORIGINS và file helper.json cạnh thư mục server. */
async function allowedOrigins() {
  const cfg = await readFile(resolve(HERE, '../helper.json'), 'utf8').then(JSON.parse).catch(() => null);
  return cleanOrigins([...(process.env.SANG_TEX_ORIGINS ?? '').split(/[\\s,]+/), ...(cfg?.origins ?? [])]);
}
// Trang web ở nơi khác chỉ được biên dịch; không được đọc kho trên máy hay chấm bài.
const REMOTE_API = new Set(['/api/status', '/api/compile', '/api/compile-batch', '/api/figure', '/api/synctex', '/api/warm']);

export function createApp(port, { origins } = {}) {
  const hosts = new Set([\`127.0.0.1:\${port}\`, \`localhost:\${port}\`]);
  const trustedOrigins = origins ? Promise.resolve(cleanOrigins(origins)) : allowedOrigins();
  return createServer(async (req, res) => {
    try {
      // Chặn trang web lạ gọi vào máy chủ cục bộ (kể cả kiểu DNS rebinding).
      if (!hosts.has(req.headers.host ?? '')) return send(res, 403, { error: 'Host không hợp lệ' });
      const url = new URL(req.url, \`http://\${req.headers.host}\`);
      if (url.pathname.startsWith('/api/')) {
        const origin = req.headers.origin;
        const remote = !!origin && !hosts.has(origin.replace(/^http:\\/\\//, ''));
        if (remote) {
          if (!(await trustedOrigins).includes(origin) || !REMOTE_API.has(url.pathname)) return send(res, 403, { error: 'Nguồn gọi không được phép' });
          res.setHeader('Access-Control-Allow-Origin', origin);
          res.setHeader('Vary', 'Origin');
          if (req.method === 'OPTIONS') {
            // Trình duyệt hỏi trước khi cho trang trực tuyến gọi vào máy này.
            res.writeHead(204, { 'Access-Control-Allow-Methods': 'GET, POST', 'Access-Control-Allow-Headers': 'content-type, x-sang-tex', 'Access-Control-Allow-Private-Network': 'true', 'Access-Control-Max-Age': '600' });
            return res.end();
          }
        }
        if (req.method === 'GET' && url.pathname === '/api/status') return send(res, 200, await status());
        if (req.method === 'GET' && url.pathname === '/api/omr/status') return send(res, 200, await omrStatus(run));
        if (req.method === 'GET' && url.pathname === '/api/library') return send(res, 200, await library());
        if (req.method !== 'POST') return send(res, 405, { error: 'Không hỗ trợ' });
        if (req.headers['x-sang-tex'] !== '1' || !String(req.headers['content-type']).startsWith('application/json')) return send(res, 403, { error: 'Thiếu tiêu đề xác nhận' });
        // Bài quét cả lớp nặng hơn nhiều so với mã nguồn.
        const body = await readBody(req, url.pathname === '/api/omr/grade' ? 3 * MAX_BODY : MAX_BODY);
        if (url.pathname === '/api/omr/sheet') return send(res, 200, await omrSheet(body, run));
        if (url.pathname === '/api/omr/grade') return send(res, 200, await gradeInTurn(() => omrGrade(body, run)));
        if (url.pathname === '/api/compile') return send(res, 200, await queued(() => compile(body)));
        if (url.pathname === '/api/compile-batch') return send(res, 200, await compileBatch(body));
        if (url.pathname === '/api/figure') return send(res, 200, await queued(() => figure(body)));
        if (url.pathname === '/api/library/read') return send(res, 200, await libraryRead(body));
        if (url.pathname === '/api/synctex') return send(res, 200, await synctex(body));
        if (url.pathname === '/api/warm') return send(res, 200, await queued(() => warm(body)));
        return send(res, 404, { error: 'Không có API này' });
      }
      const rel = normalize(decodeURIComponent(url.pathname)).replace(/^[/\\\\]+/, '') || 'index.html';
      const path = join(DIST, rel);
      if (path !== DIST && !path.startsWith(DIST + sep)) return send(res, 403, { error: 'Không được phép' });
      const info = await stat(path).catch(() => null);
      if (!info?.isFile()) return send(res, 404, 'Không tìm thấy. Nếu vừa tải mã, hãy chạy: npm run build trong sang-latex/web', 'text/plain; charset=utf-8');
      // File có mã băm trong tên không bao giờ đổi nội dung: cho trình duyệt giữ lại.
      const forever = rel.startsWith('assets/') ? 'public, max-age=31536000, immutable' : 'no-store';
      return send(res, 200, await readFile(path), MIME[extname(path)] ?? 'application/octet-stream', forever);
    } catch (e) {
      if (!(e instanceof HttpError)) console.error(e);
      if (!res.headersSent) send(res, e.status ?? 500, { error: e.message });
    }
  });
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const port = Number(process.env.SANG_TEX_PORT || process.env.PORT) || 5178;
  createApp(port)
    .on('error', (e) => { console.error(e.code === 'EADDRINUSE' ? \`Cổng \${port} đang bận (có thể S.Tex đã chạy sẵn).\` : e.message); process.exit(1); })
    .listen(port, '127.0.0.1', async () => {
      console.log(\`S.Tex đang chạy: http://127.0.0.1:\${port}\`);
      const web = await allowedOrigins();
      if (web.length) console.log(\`Trang web được phép nhờ máy này biên dịch: \${web.join(', ')}\`);
      const t = await tools();
      console.log(t.pdflatex ? \`Đã thấy \${t.pdflatex}\` : 'CHƯA THẤY pdflatex: hãy cài TeX Live, MacTeX hoặc MiKTeX rồi mở lại.');
    });
}
`,i=`// Đọc log TeX, dùng chung cho máy chủ và trình duyệt.

/** LaTeX còn đòi chạy thêm một lượt. */
export const RERUN = /Rerun to get|Label\\(s\\) may have changed|Please rerun|Table widths have changed/;

/** Lấy các lỗi từ log (định dạng file:dòng của TeX Live và MiKTeX, cùng dòng "! …"). */
export function parseLog(log) {
  const errors = [];
  const warnings = [];
  const seen = new Set();
  const lines = log.split(/\\r?\\n/);
  for (let i = 0; i < lines.length; i++) {
    let x = /^(?:\\.\\/|\\/)?([^:\\n()]+\\.(?:tex|sty|cls)):(\\d+): (.*)$/.exec(lines[i]);
    if (x) {
      let message = x[3];
      const ctx = lines.slice(i + 1, i + 6).find((l) => /^l\\.\\d+ /.test(l));
      if (/Undefined control sequence/.test(message) && ctx) message += \` — \${ctx.replace(/^l\\.\\d+ /, '').trim()}\`;
      const key = \`\${x[1]}:\${x[2]}:\${message}\`;
      if (!seen.has(key)) { seen.add(key); errors.push({ file: x[1], line: +x[2], message }); }
      continue;
    }
    x = /^! (.*)$/.exec(lines[i]);
    if (x) {
      const at = lines.slice(i + 1, i + 30).map((l) => /^l\\.(\\d+)/.exec(l)).find(Boolean);
      const key = \`!\${x[1]}:\${at?.[1]}\`;
      if (!seen.has(key)) { seen.add(key); errors.push({ file: '', line: at ? +at[1] : 0, message: x[1] }); }
      continue;
    }
    if (/^(LaTeX|Package \\S+) Warning: .*(Reference|multiply|Citation)/.test(lines[i])) warnings.push(lines[i]);
    if (/^Overfull \\\\hbox \\((\\d+)/.test(lines[i]) && +/\\((\\d+)/.exec(lines[i])[1] > 15) warnings.push(lines[i]);
  }
  return { errors: errors.slice(0, 40), warnings: warnings.slice(0, 30) };
}
`,a=`// Biên dịch siêu tốc: "đóng gói" phần mở đầu thành một format (mylatexformat) rồi dùng lại.
// Nạp tikz, tcolorbox, ex_test… chiếm phần lớn thời gian; lần sau chỉ còn xử lý nội dung.
import { createHash } from 'node:crypto';
import { copyFile, link, mkdir, readdir, readFile, rename, rm, stat, utimes } from 'node:fs/promises';
import { homedir } from 'node:os';
import { extname, join } from 'node:path';
import { formatArgs } from './platform.mjs';

// Format cất lâu dài để mở máy lại vẫn dịch nhanh ngay lần đầu (thư mục tạm của hệ điều hành bị dọn định kỳ).
export const FORMAT_DIR = join(process.env.SANG_TEX_CACHE
  || (process.platform === 'win32' ? join(process.env.LOCALAPPDATA || homedir(), 'sang-tex') : join(homedir(), '.cache', 'sang-tex')), 'formats');
const MAX_FORMATS = 14;
const STYLE = new Set(['.sty', '.cls', '.def', '.cfg', '.clo', '.fd', '.ldf']);

export { canPrecompile, preambleOf, splitDump } from './preamble.mjs';

const building = new Map();
const refused = new Set();

export const refuse = (key) => { refused.add(key); return rm(join(FORMAT_DIR, \`\${key}.fmt\`), { force: true }); };

async function prune() {
  const names = (await readdir(FORMAT_DIR).catch(() => [])).filter((n) => n.endsWith('.fmt'));
  if (names.length <= MAX_FORMATS) return;
  const dated = await Promise.all(names.map(async (n) => ({ n, t: (await stat(join(FORMAT_DIR, n)).catch(() => ({ mtimeMs: 0 }))).mtimeMs })));
  dated.sort((a, b) => b.t - a.t);
  await Promise.all(dated.slice(MAX_FORMATS).map((x) => rm(join(FORMAT_DIR, x.n), { force: true })));
}

/** Khoá của format: đổi trình biên dịch, phần mở đầu hay bất kỳ gói đi kèm nào thì khoá đổi. */
async function formatKey(dir, preamble, engineId) {
  const hash = createHash('sha1').update(\`\${engineId}\\0\${preamble}\`);
  const walk = async (rel) => {
    for (const e of (await readdir(join(dir, rel), { withFileTypes: true })).sort((a, b) => a.name.localeCompare(b.name))) {
      const path = rel ? \`\${rel}/\${e.name}\` : e.name;
      if (e.isDirectory()) await walk(path);
      else if (STYLE.has(extname(e.name).toLowerCase())) hash.update(\`\\0\${path}\\0\`).update(await readFile(join(dir, path)));
    }
  };
  await walk('');
  return hash.digest('hex').slice(0, 24);
}

/**
 * Chuẩn bị format cho file \`main\` trong \`dir\`. Trả về tên format đã đặt vào \`dir\`, hoặc null nếu không dùng được.
 * \`run(cmd, args, cwd, timeout)\` là hàm chạy tiến trình của máy chủ; \`args\` tạo cờ lệnh theo bản TeX.
 */
export async function prepareFormat({ run, dir, main, preamble, engineId, args = (job) => formatArgs('texlive', job, main) }) {
  const key = await formatKey(dir, preamble, engineId);
  if (refused.has(key)) return null;
  const cached = join(FORMAT_DIR, \`\${key}.fmt\`);
  const ready = () => stat(cached).then(() => true, () => false);
  let built = false;
  if (!(await ready())) {
    if (!building.has(key)) {
      building.set(key, (async () => {
        await mkdir(FORMAT_DIR, { recursive: true });
        const job = \`sx-\${key}\`;
        // MiKTeX có thể phải tải gói còn thiếu ở lần đầu nên cần thời gian dài hơn.
        const r = await run('pdflatex', args(job), dir, 180_000);
        if (r.code === 0) await rename(join(dir, \`\${job}.fmt\`), cached).then(() => prune());
        else refused.add(key);
        await Promise.all(['fmt', 'log'].map((x) => rm(join(dir, \`\${job}.\${x}\`), { force: true })));
      })().finally(() => building.delete(key)));
    }
    await building.get(key);
    built = true;
    if (!(await ready())) return null;
  }
  const local = join(dir, \`sx-\${key}.fmt\`);
  await rm(local, { force: true });
  await link(cached, local).catch(() => copyFile(cached, local));
  const now = new Date();
  await utimes(cached, now, now).catch(() => {});
  return { key, name: \`sx-\${key}\`, built };
}

const AUX = ['aux', 'toc', 'out', 'nav', 'snm', 'lof', 'lot'];

/** Dấu vân tay các file phụ trợ: không đổi giữa hai lượt thì không cần chạy thêm. */
export async function auxState(dir, base) {
  const hash = createHash('sha1');
  for (const ext of AUX) hash.update(\`\\0\${ext}\\0\`).update(await readFile(join(dir, \`\${base}.\${ext}\`)).catch(() => ''));
  return hash.digest('hex');
}

export const clearAux = (dir, base) => Promise.all([...AUX, 'fls', 'fdb_latexmk'].map((x) => rm(join(dir, \`\${base}.\${x}\`), { force: true })));
`,o=`#!/bin/zsh
# Mở S.Tex trên macOS (hoặc Linux có zsh): chạy máy chủ biên dịch cục bộ.
# Trong thư mục dự án thì dựng web và mở luôn; trong gói "trợ lý dịch" thì phục vụ trang web trực tuyến.
set -e
here="\${0:A:h}"
port="\${SANG_TEX_PORT:-5178}"
url="http://127.0.0.1:$port"
export PATH="$PATH:/Library/TeX/texbin:/usr/local/bin:/opt/homebrew/bin"

if ! command -v node >/dev/null 2>&1; then
  [[ -s "$HOME/.nvm/nvm.sh" ]] && source "$HOME/.nvm/nvm.sh"
fi
command -v node >/dev/null 2>&1 || { echo "Chưa cài Node.js (https://nodejs.org)."; read -k1; exit 1; }
command -v pdflatex >/dev/null 2>&1 || echo "Cảnh báo: chưa thấy pdflatex. Cài MacTeX, TeX Live hoặc MiKTeX để biên dịch trên máy."

if curl -fsS "$url/api/status" 2>/dev/null | grep -q '"sang-tex"'; then
  echo "S.Tex đang chạy sẵn: $url"; [[ -d "$here/web" ]] && open "$url"; exit 0
fi

if [[ -f "$here/web/package.json" ]]; then
  cd "$here/web"
  if [[ ! -f dist/index.html || -n "$(find src index.html vite.config.ts ../tex -newer dist/index.html -print -quit)" ]]; then
    echo "Đang dựng web (lần đầu cần tải thư viện)…"
    [[ -d node_modules ]] || npm install --no-audit --no-fund
    SANG_TEX_LOCAL=1 npx vite build
  fi
  (for i in {1..60}; do curl -fsS "$url/api/status" >/dev/null 2>&1 && { open "$url"; break; }; sleep 0.25; done) &
else
  echo "Trợ lý dịch: quay lại trang S.Tex trên trình duyệt và bấm \\"Kết nối TeX trên máy\\"."
fi
echo "Giữ cửa sổ này mở khi đang dùng. Đóng cửa sổ (hoặc Ctrl+C) để tắt."
# Nếu đã biên dịch S.Tex Rust Desktop (đa nhân, không cần Node khi chạy lẻ), ưu tiên khởi chạy khi đang ở chế độ trợ lý dịch trực tuyến:
rust_bin="$here/rust-core/target/release/stex-desktop"
if [[ ! -d "$here/web/src" && -x "$rust_bin" ]]; then
  SANG_TEX_PORT="$port" exec "$rust_bin" --port "$port"
fi
SANG_TEX_PORT="$port" exec node "$here/server/server.mjs"
`,s=`@echo off\r
chcp 65001 >nul\r
rem Mở S.Tex trên Windows: chạy máy chủ biên dịch cục bộ (TeX Live hoặc MiKTeX).\r
setlocal\r
cd /d "%~dp0"\r
if "%SANG_TEX_PORT%"=="" set "SANG_TEX_PORT=5178"\r
where node >nul 2>nul\r
if errorlevel 1 (\r
  echo Chưa cài Node.js. Tải tại https://nodejs.org rồi mở lại file này.\r
  pause\r
  exit /b 1\r
)\r
if not exist "web\\package.json" goto helper\r
if exist "web\\dist\\index.html" goto open\r
echo Đang dựng web lần đầu, cần mạng để tải thư viện...\r
pushd web\r
if not exist node_modules call npm install --no-audit --no-fund\r
set "SANG_TEX_LOCAL=1"\r
call npx vite build\r
popd\r
:open\r
start "" /min cmd /c "ping -n 3 127.0.0.1 >nul && explorer http://127.0.0.1:%SANG_TEX_PORT%"\r
goto run\r
:helper\r
echo Trợ lý dịch: quay lại trang S.Tex trên trình duyệt và bấm "Kết nối TeX trên máy".\r
:run\r
echo Giữ cửa sổ này mở khi đang dùng. Đóng cửa sổ để tắt.\r
if not exist "web\\src" if exist "stex-desktop.exe" (\r
  stex-desktop.exe --port %SANG_TEX_PORT%\r
  pause\r
  exit /b\r
)\r
node "server\\server.mjs"\r
pause\r
`;export{o as M,s as W,a as _,i as a,r as b,t as c,e as d,n as e};
