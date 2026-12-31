type Fact = { value: string } | { unconfirmed: true; label?: string; reason?: string };

/** 확인한 값은 그대로, 확인하지 못한 값은 '미확인'으로 보여줍니다. */
export const factText = (fact: Fact): string =>
  'value' in fact ? fact.value : (fact.label ?? '미확인');

/** 받침에 맞는 조사를 붙입니다. 예: josa('수달', '을', '를') → '수달을' */
export function josa(word: string, withFinal: string, withoutFinal: string): string {
  const code = word.charCodeAt(word.length - 1) - 0xac00;
  const hasFinal = code >= 0 && code < 11172 && code % 28 !== 0;
  return word + (hasFinal ? withFinal : withoutFinal);
}

/** 공개한 동물이 세 종 이하면 이름을, 더 많으면 수를 보여줍니다. */
export function animalNames(names: string[]): string {
  return names.length <= 3 ? names.join(', ') : `동물 ${names.length}종`;
}

/** 사이트 안의 주소를 만듭니다. GitHub Pages에서는 앞에 저장소 이름이 붙습니다. */
export const link = (path = ''): string => import.meta.env.BASE_URL + path;

/** '2026-12-30' → '2026년 12월 30일' */
export const koreanDate = (date: string): string => {
  const [year, month, day] = date.split('-').map(Number);
  return `${year}년 ${month}월 ${day}일`;
};

/** 수를 우리말로 바꿉니다. 예: 5 → '다섯'. 열보다 크면 숫자 그대로 씁니다. */
export const countWord = (count: number): string =>
  ['한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉', '열'][count - 1] ?? String(count);
