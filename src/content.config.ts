import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import {
  ANIMAL_CATEGORIES,
  CAREER_GROUPS,
  CERTIFICATE_TYPES,
  STORY_TOPICS,
} from './lib/categories';

const text = z.string().trim().min(1);
const date = z.iso.date();
const url = z.url({ protocol: /^https$/ });

const source = z.strictObject({ title: text, url, covers: text, checkedAt: date });

// 확인한 값과 미확인을 구분합니다. 값을 빈칸으로 두면 빌드가 멈춥니다.
const fact = z.union([
  z.strictObject({ value: text }),
  // label은 화면에 '미확인' 대신 보여줄 말, reason은 작업자를 위한 기록입니다.
  z.strictObject({ unconfirmed: z.literal(true), label: text.optional(), reason: text.optional() }),
]);

const row = z.strictObject({ label: text, text });
const rowTable = z.strictObject({ intro: text, rows: z.array(row).min(1), note: text.optional() });

const json = (folder: string) => glob({ pattern: '*.json', base: `./src/content/${folder}` });

const photos = defineCollection({
  loader: json('photos'),
  schema: ({ image }) =>
    z.strictObject({
      file: image(),
      // 좁은 화면을 채울 때 쓰는 세로 사진. 가로 사진보다 용량이 작습니다.
      portrait: image().optional(),
      alt: text,
      // 상세 화면의 첫 사진에 쓰는 자세한 설명
      description: text.optional(),
      // 사진을 자를 때 남길 위치 (가로 세로)
      focus: z.string().regex(/^\d{1,3}% \d{1,3}%$/),
      title: text,
      author: text,
      sourceUrl: url,
      license: text,
      licenseUrl: url,
      changes: text,
      // 사진 속 동물이 이름과 맞는지 검수한 기록
      speciesCheck: text,
    }),
});

const animals = defineCollection({
  loader: json('animals'),
  schema: z.strictObject({
    name: text,
    englishName: text,
    scientificName: text,
    category: z.enum(ANIMAL_CATEGORIES),
    family: text,
    summary: text,
    photos: z.strictObject({
      main: reference('photos'),
      // 홈 첫 화면에 쓰는 사진
      hero: reference('photos').optional(),
      habitat: reference('photos').optional(),
      gallery: z.array(reference('photos')).default([]),
    }),
    facts: z.strictObject({
      taxonomy: fact,
      bodyLength: fact,
      tailLength: fact,
      fur: fact,
      weight: fact,
      lifespan: fact,
      habitat: fact,
      shelter: fact,
      koreaRange: fact,
      diet: fact,
      activity: fact,
      social: fact,
      gestation: fact,
      litterSize: fact,
    }),
    factsNote: text.optional(),
    conservation: z.strictObject({
      korea: fact,
      international: fact,
      assessedAt: fact,
      threats: fact,
    }),
    behaviors: z
      .array(z.strictObject({ title: text, text, photo: reference('photos') }))
      .default([]),
    habitatStory: z.strictObject({ title: text, text }).optional(),
    survey: z
      .strictObject({ title: text, figure: text, text, rows: z.array(row).min(1) })
      .optional(),
    coexistence: z.strictObject({
      title: text,
      steps: z.array(text).min(1),
      links: z.array(z.strictObject({ label: text, url })).default([]),
    }),
    careers: z.array(z.strictObject({ career: reference('careers'), text })).min(1),
    sources: z.array(source).min(1),
    reviewedAt: date,
  }),
});

const storyBase = z.strictObject({
  title: text,
  // 현재 위치에 쓰는 짧은 제목
  shortTitle: text.optional(),
  teaser: text,
  topic: z.enum(STORY_TOPICS),
  photo: reference('photos'),
  featured: z.boolean().default(false),
  animals: z.array(reference('animals')).min(1),
  careers: z.array(reference('careers')).default([]),
});
const storyArticle = {
  summary: text,
  photoCaption: text,
  keyPoints: z.array(text).min(1),
  sources: z.array(source).min(1),
  reviewedAt: date,
};

const stories = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/stories' }),
  schema: z.discriminatedUnion('status', [
    // planned: 제목과 소개만 있음 / draft: 공개 전 원고 / published: 공개
    storyBase.extend({ status: z.literal('planned') }),
    storyBase.extend({ status: z.literal('draft'), ...storyArticle, draftNote: text }),
    storyBase.extend({ status: z.literal('published'), ...storyArticle, publishedAt: date }),
  ]),
});

const careerBase = z.strictObject({
  name: text,
  order: z.int().positive(),
  group: z.enum(CAREER_GROUPS),
  summary: text,
  field: text,
  requirement: z.strictObject({ label: text, content: fact }),
  certificates: z.array(reference('certificates')).default([]),
});

const careers = defineCollection({
  loader: json('careers'),
  schema: z.discriminatedUnion('status', [
    careerBase.extend({ status: z.literal('planned') }),
    careerBase.extend({
      status: z.literal('published'),
      lead: text,
      workplace: text,
      majors: text,
      duties: z.array(row).min(1),
      dayExample: z.strictObject({
        title: text,
        intro: text,
        items: z.array(z.strictObject({ time: z.string().regex(/^\d{2}:\d{2}$/), text })).min(1),
      }),
      highlight: z.strictObject({ title: text, text, photo: reference('photos'), caption: text }),
      skills: z.array(text).min(1),
      skillsNote: text,
      preparationIntro: text,
      preparation: z.array(row).min(1),
      hiringExample: rowTable,
      staffing: z.strictObject({ emphasis: text, intro: text, items: z.array(text).min(1) }),
      conditions: z.strictObject({
        intro: text,
        rows: z.array(z.strictObject({ label: text, content: fact })).min(1),
      }),
      sources: z.array(source).min(1),
    }),
  ]),
});

const certificateBase = z.strictObject({
  name: text,
  order: z.int().positive(),
  typeDetail: text,
  summary: text,
  issuer: text,
  requirements: z.strictObject({
    intro: text.optional(),
    items: z.array(text).min(1),
    note: text.optional(),
  }),
  official: z.strictObject({ label: text, url }),
  checkedAt: date,
});
const [national, accredited, registered] = CERTIFICATE_TYPES;

const certificates = defineCollection({
  loader: json('certificates'),
  schema: z.discriminatedUnion('type', [
    certificateBase.extend({ type: z.literal(national) }),
    certificateBase.extend({ type: z.literal(accredited), registrationNumber: text }),
    certificateBase.extend({ type: z.literal(registered), registrationNumber: text }),
  ]),
});

export const collections = { photos, animals, stories, careers, certificates };
