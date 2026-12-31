// 상세에서 '동물 목록으로 돌아가기'를 눌러도 찾던 조건이 유지되게 합니다 (D-23).
const KEY = 'animals:list-query';

export function rememberListQuery(query: string) {
  try {
    sessionStorage.setItem(KEY, query);
  } catch {
    // 저장할 수 없는 브라우저에서는 전체 목록으로 돌아갑니다.
  }
}

export function restoreListQuery(anchor: HTMLAnchorElement) {
  try {
    anchor.search = sessionStorage.getItem(KEY) ?? '';
  } catch {
    // 위와 같습니다.
  }
}
