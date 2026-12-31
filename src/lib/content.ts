import { getCollection, type CollectionEntry, type CollectionKey } from 'astro:content';

type Ref = { collection: CollectionKey; id: string };

/**
 * 모든 콘텐츠를 불러오고 서로의 연결을 검사합니다.
 * 형식은 content.config.ts가, 없는 콘텐츠로 가는 연결은 이 함수가 막습니다.
 */
export async function loadContent() {
  const [photos, animals, stories, careers, certificates] = await Promise.all([
    getCollection('photos'),
    getCollection('animals'),
    getCollection('stories'),
    getCollection('careers'),
    getCollection('certificates'),
  ]);

  const entries = [...photos, ...animals, ...stories, ...careers, ...certificates];
  const known = new Set(entries.map((entry) => `${entry.collection}/${entry.id}`));
  const errors: string[] = [];

  for (const entry of entries) {
    for (const ref of findRefs(entry.data)) {
      if (!known.has(`${ref.collection}/${ref.id}`)) {
        errors.push(`${entry.collection}/${entry.id}: 없는 콘텐츠와 연결됨 (${ref.collection}/${ref.id})`);
      }
    }
  }

  for (const story of stories) {
    const hasBody = Boolean(story.body?.trim());
    if (story.data.status !== 'planned' && !hasBody) {
      errors.push(`stories/${story.id}: 본문이 비어 있음`);
    }
  }
  const featured = stories.filter((story) => story.data.featured);
  if (featured.length !== 1) errors.push(`stories: 대표 이야기는 한 편이어야 함 (현재 ${featured.length}편)`);

  if (errors.length > 0) throw new Error(`콘텐츠 검사 실패\n- ${errors.join('\n- ')}`);

  return {
    photos,
    animals: animals.sort((a, b) => a.data.name.localeCompare(b.data.name, 'ko')),
    stories,
    careers: careers.sort((a, b) => a.data.order - b.data.order),
    certificates: certificates.sort((a, b) => a.data.order - b.data.order),
  };
}

export type Content = Awaited<ReturnType<typeof loadContent>>;

// 연결은 한쪽 파일에만 적고, 반대쪽은 아래 함수로 찾습니다. 두 파일의 내용이 어긋나지 않습니다.
export const storiesOfAnimal = (content: Content, id: string): CollectionEntry<'stories'>[] =>
  content.stories.filter((story) => story.data.animals.some((ref) => ref.id === id));

export const animalsOfCareer = (content: Content, id: string): CollectionEntry<'animals'>[] =>
  content.animals.filter((animal) => animal.data.careers.some((item) => item.career.id === id));

export const storiesOfCareer = (content: Content, id: string): CollectionEntry<'stories'>[] =>
  content.stories.filter((story) => story.data.careers.some((ref) => ref.id === id));

export const careersOfCertificate = (content: Content, id: string): CollectionEntry<'careers'>[] =>
  content.careers.filter((career) => career.data.certificates.some((ref) => ref.id === id));

function findRefs(value: unknown): Ref[] {
  if (Array.isArray(value)) return value.flatMap(findRefs);
  if (value === null || typeof value !== 'object') return [];
  const item = value as Record<string, unknown>;
  if (typeof item.collection === 'string' && typeof item.id === 'string') return [item as Ref];
  return Object.values(item).flatMap(findRefs);
}

/** 연결을 이미 검사했으므로 없으면 코드의 오류입니다. */
export function pick<T extends { id: string }>(entries: T[], id: string): T {
  const entry = entries.find((item) => item.id === id);
  if (!entry) throw new Error(`없는 콘텐츠: ${id}`);
  return entry;
}

export const photoOf = (content: Content, ref: { id: string }): CollectionEntry<'photos'> =>
  pick(content.photos, ref.id);
