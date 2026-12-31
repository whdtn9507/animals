import type { APIRoute } from 'astro';
import { loadContent } from '../lib/content';
import { link } from '../lib/text';

// 검색엔진에 알려 줄 화면 목록입니다. 공개한 내용만 넣고 준비 중인 직업과 공개 전 원고는 뺍니다.
export const GET: APIRoute = async ({ site }) => {
  const { animals, stories, careers } = await loadContent();
  const paths = [
    '',
    'animals/',
    ...animals.map(({ id }) => `animals/${id}/`),
    'stories/',
    ...stories.filter(({ data }) => data.status === 'published').map(({ id }) => `stories/${id}/`),
    'careers/',
    ...careers.filter(({ data }) => data.status === 'published').map(({ id }) => `careers/${id}/`),
    'certificates/',
    'about/',
  ];
  const urls = paths.map((path) => `  <url><loc>${new URL(link(path), site).href}</loc></url>`);

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
