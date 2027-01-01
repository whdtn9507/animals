// Pretendard를 사이트에 맞게 나누어 src/assets/fonts/pretendard에 저장합니다.
// 평소 빌드에는 필요 없습니다. 글을 많이 바꿔 글꼴 파일을 다시 나눌 때만 실행합니다.
//
//   npm install --no-save pretendard@1.3.9 subset-font@2
//   node scripts/subset-font.mjs
//
// used.woff2: src에 적힌 글자. 모든 화면에서 받습니다.
// rest-*.woff2: 나머지 자주 쓰는 한글. 그 글자가 화면에 나올 때만 브라우저가 받습니다.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import subsetFont from 'subset-font';

const require = createRequire(import.meta.url);
const root = new URL('../', import.meta.url);
const src = new URL('src/', root);
const out = new URL('assets/fonts/pretendard/', src);
const fontPath = process.argv[2] ?? require.resolve('pretendard/dist/web/variable/woff2/PretendardVariable.woff2');
const font = readFileSync(fontPath);

const texts = readdirSync(src, { recursive: true })
  .filter((file) => /\.(astro|ts|json|md|scss)$/.test(file) && !file.includes('fonts'))
  .map((file) => readFileSync(new URL(file.replaceAll('\\', '/'), src), 'utf8'));
const ascii = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i));
const byCode = (a, b) => a.codePointAt(0) - b.codePointAt(0);
const used = [...new Set([...ascii, ...texts.join('')])].filter((char) => char >= ' ').sort(byCode);

// KS X 1001에 있는 한글 2,350자와 낱자
const decoder = new TextDecoder('euc-kr');
const common = [];
for (let row = 0xb0; row <= 0xc8; row += 1) {
  for (let cell = 0xa1; cell <= 0xfe; cell += 1) common.push(decoder.decode(Uint8Array.of(row, cell)));
}
for (let code = 0x3131; code <= 0x3163; code += 1) common.push(String.fromCharCode(code));
const rest = common.filter((char) => !used.includes(char)).sort(byCode);

const unicodeRange = (chars) => {
  const ranges = [];
  for (const char of chars) {
    const code = char.codePointAt(0);
    const last = ranges.at(-1);
    if (last && last[1] === code - 1) last[1] = code;
    else ranges.push([code, code]);
  }
  const hex = (code) => code.toString(16).toUpperCase();
  return ranges.map(([from, to]) => `U+${hex(from)}${from === to ? '' : `-${hex(to)}`}`);
};

const groups = [['used', used]];
const size = 240;
for (let i = 0; i < rest.length; i += size) groups.push([`rest-${i / size + 1}`, rest.slice(i, i + size)]);

mkdirSync(out, { recursive: true });
for (const file of readdirSync(out)) if (file.endsWith('.woff2')) rmSync(new URL(file, out));

const files = [];
for (const [name, chars] of groups) {
  const data = await subsetFont(font, chars.join(''), {
    targetFormat: 'woff2',
    variationAxes: { wght: { min: 400, max: 700 } },
  });
  writeFileSync(new URL(`${name}.woff2`, out), data);
  files.push({ file: `${name}.woff2`, unicodeRange: unicodeRange(chars) });
  console.log(name, chars.length, `${Math.round(data.length / 1024)}KB`);
}
writeFileSync(new URL('files.json', out), `${JSON.stringify(files, null, 2)}\n`);
