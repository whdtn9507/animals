import { defineConfig } from 'astro/config';

// GitHub Pages에서는 주소 뒤에 저장소 이름이 붙습니다. 저장소 이름을 바꾸면 base도 함께 바꿉니다.
export default defineConfig({
  site: 'https://whdtn9507.github.io',
  base: '/animals/',
  trailingSlash: 'always',
  output: 'static',
});
