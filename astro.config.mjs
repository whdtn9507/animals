import { readFileSync } from 'node:fs';
import { defineConfig, fontProviders } from 'astro/config';

// 나누어 둔 글꼴 파일과 파일마다 담은 글자. scripts/subset-font.mjs가 만듭니다.
const pretendard = JSON.parse(readFileSync(new URL('./src/assets/fonts/pretendard/files.json', import.meta.url), 'utf8'));

// GitHub Pages에서는 주소 뒤에 저장소 이름이 붙습니다. 저장소 이름을 바꾸면 base도 함께 바꿉니다.
export default defineConfig({
  site: 'https://whdtn9507.github.io',
  base: '/animals/',
  trailingSlash: 'always',
  output: 'static',
  // 글꼴은 사이트와 함께 배포합니다. 방문자가 다른 서버에 접속하지 않습니다.
  fonts: [
    {
      // 굵기가 이어진 글꼴 하나로 400부터 700까지 모두 씁니다.
      // 사이트에 적힌 글자는 첫 파일에 있고, 나머지는 그 글자가 나올 때만 받습니다.
      provider: fontProviders.local(),
      name: 'Pretendard',
      cssVariable: '--font-sans',
      fallbacks: ['sans-serif'],
      options: {
        variants: pretendard.map(({ file, unicodeRange }) => ({
          weight: '400 700',
          style: 'normal',
          src: [`./src/assets/fonts/pretendard/${file}`],
          unicodeRange,
        })),
      },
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
