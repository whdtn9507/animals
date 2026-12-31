export const ANIMAL_CATEGORIES = ['포유류', '조류', '파충류', '양서류', '어류', '무척추동물'] as const;
export const STORY_TOPICS = ['행동과 습성', '생태', '동물 상식', '동물복지 및 보전'] as const;
export const CAREER_GROUPS = ['돌보는 일', '치료하는 일', '연구하는 일'] as const;
export const CERTIFICATE_TYPES = ['국가자격', '공인 민간자격', '등록 민간자격'] as const;

// 분류의 주소와 그림 이름
export const CATEGORY_KEYS = {
  포유류: 'mammal',
  조류: 'bird',
  파충류: 'reptile',
  양서류: 'amphibian',
  어류: 'fish',
  무척추동물: 'invertebrate',
} as const satisfies Record<(typeof ANIMAL_CATEGORIES)[number], string>;
