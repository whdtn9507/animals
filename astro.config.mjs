import { defineConfig, fontProviders } from 'astro/config';

// GitHub Pages에서는 주소 뒤에 저장소 이름이 붙습니다. 저장소 이름을 바꾸면 base도 함께 바꿉니다.
export default defineConfig({
  site: 'https://whdtn9507.github.io',
  base: '/animals/',
  trailingSlash: 'always',
  output: 'static',
  // 글꼴은 빌드할 때 내려받아 사이트와 함께 배포합니다. 방문자가 다른 서버에 접속하지 않습니다.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Noto Sans KR',
      cssVariable: '--font-sans',
      // 굵기가 이어진 글꼴 하나로 400, 500, 700을 모두 씁니다.
      weights: ['400 700'],
      styles: ['normal'],
      subsets: ['korean', 'latin'],
      fallbacks: ['sans-serif'],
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
