export const ANIMAL_CATEGORIES = ['포유류', '조류', '파충류', '양서류', '어류', '무척추동물'] as const;
export const STORY_TOPICS = ['동물복지 및 보전', '행동과 습성', '생태', '동물 상식'] as const;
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

export const CAREER_GROUP_TEXT: Record<(typeof CAREER_GROUPS)[number], string> = {
  '돌보는 일': '매일 먹이고 살피며 지내는 환경을 관리합니다.',
  '치료하는 일': '아픈 동물을 진료하고 간호합니다.',
  '연구하는 일': '야생동물과 사는 곳을 지킬 방법을 찾습니다.',
};

export const CERTIFICATE_TYPE_TEXT: Record<(typeof CERTIFICATE_TYPES)[number], string> = {
  국가자격: '법에 따라 나라가 관리하는 자격입니다.',
  '공인 민간자격': '민간기관이 만들고 나라가 공인한 자격입니다.',
  '등록 민간자격': '민간기관이 만들고 정부에 등록한 자격입니다.',
};
