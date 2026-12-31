import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig, fontProviders } from 'astro/config';

// src에 적힌 글자를 모두 모읍니다. 빈칸, 영문, 숫자, 문장 부호는 항상 넣습니다.
const src = new URL('./src/', import.meta.url);
const texts = readdirSync(src, { recursive: true })
  .filter((file) => /\.(astro|ts|json|md|scss)$/.test(file))
  .map((file) => readFileSync(new URL(file.replaceAll('\\', '/'), src), 'utf8'));
const ascii = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i));
const usedGlyphs = [...new Set([...ascii, ...texts.join('')])].filter((char) => char >= ' ').sort().join('');

// GitHub Pages에서는 주소 뒤에 저장소 이름이 붙습니다. 저장소 이름을 바꾸면 base도 함께 바꿉니다.
export default defineConfig({
  site: 'https://whdtn9507.github.io',
  base: '/animals/',
  trailingSlash: 'always',
  output: 'static',
  // 글꼴은 빌드할 때 내려받아 사이트와 함께 배포합니다. 방문자가 다른 서버에 접속하지 않습니다.
  fonts: [
    {
      // 명조는 홈 제목에만 내려받고, 본문과 다른 화면은 기존 글꼴을 사용합니다.
      provider: fontProviders.google(),
      name: 'Noto Serif KR',
      cssVariable: '--font-editorial',
      weights: [500],
      styles: ['normal'],
      subsets: ['korean', 'latin'],
      fallbacks: ['serif'],
      options: { experimental: { glyphs: ['야생을가까이동물도감수달야생을돌보는일사육사를꿈꾸던마음에서' + usedGlyphs.slice(0, 95) + '이야기구조된두마리가만나기까지동물찾아보기곁에서일하는다섯가지방법사육사관련자격증시작했습니다'] } },
    },

    {
      provider: fontProviders.google(),
      name: 'Noto Sans KR',
      cssVariable: '--font-sans',
      // 굵기가 이어진 글꼴 하나로 400, 500, 700을 모두 씁니다.
      weights: ['400 700'],
      styles: ['normal'],
      subsets: ['korean', 'latin'],
      fallbacks: ['sans-serif'],
      // 쓰는 글자만 담아 파일 하나로 받습니다. 방문자가 입력한 다른 한글은 기기의 글꼴로 보입니다.
      // 개발용 화면을 연 채 새 글자를 추가했다면 다시 실행해야 글꼴에 들어갑니다.
      options: { experimental: { glyphs: [usedGlyphs] } },
    },
    {
      // 사이트 이름에만 쓰므로 필요한 글자만 내려받습니다.
      provider: fontProviders.google(),
      name: 'Noto Serif KR',
      cssVariable: '--font-serif',
      weights: [600],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['serif'],
      options: { experimental: { glyphs: ['ANIMALS'] } },
    },
  ],
});
