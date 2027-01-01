# ANIMALS 2.0

동물 한 종에서 이야기와 돌보는 직업까지 이어서 알아보는 사이트입니다. 취업용 포트폴리오로 만드는 개인 프로젝트이며, 동물원이나 공공기관이 운영하지 않습니다.

동물, 이야기, 진로, 자격증, 소개 화면이 있습니다. 상세 내용은 수달과 사육사부터 실었고, 이야기는 공개 전 원고입니다.

사이트: https://whdtn9507.github.io/animals/

## 사용 기술

Astro, TypeScript, SCSS, JSON과 Markdown

## 실행

Node.js 22.23.4 이상이 필요합니다.

| 명령 | 하는 일 |
| --- | --- |
| `npm ci` | 필요한 프로그램 설치 |
| `npm run dev` | 개발용 화면 열기 (`http://localhost:4321/animals/`) |
| `npm run check` | 타입 오류 검사 |
| `npm run build` | 타입과 자료를 검사한 뒤 `dist`에 사이트 만들기 |
| `npm run preview` | 만든 사이트 확인 |

## 배포

`main`에 올리면 GitHub Actions가 사이트를 만들어 GitHub Pages에 공개합니다. 설정은 `.github/workflows/deploy.yml`에 있습니다.

## 자료

| 위치 | 내용 |
| --- | --- |
| `src/content/animals` | 동물 (JSON) |
| `src/content/stories` | 이야기 (Markdown) |
| `src/content/careers` | 직업 (JSON) |
| `src/content/certificates` | 자격증 (JSON) |
| `src/content/photos` | 사진의 촬영자, 이용 조건, 대체 텍스트, 종 검수 기록 (JSON) |
| `src/content.config.ts` | 자료의 형식 |
| `src/lib/content.ts` | 연결 검사와 관련 콘텐츠 찾기 |

- 파일 이름이 주소가 됩니다. `animals/otter.json`은 `/animals/otter/`에서 씁니다.
- 확인한 값은 `{ "value": "5~14kg" }`, 확인하지 못한 값은 `{ "unconfirmed": true, "reason": "..." }`으로 적습니다. 빈칸이면 빌드가 멈춥니다.
- 동물과 직업의 연결은 동물 파일에, 이야기와의 연결은 이야기 파일에만 적습니다. 반대쪽 연결은 자동으로 찾습니다.
- 이야기와 직업의 `status`는 준비 중이면 `planned`, 공개하면 `published`입니다. 이야기에는 공개 전 원고를 뜻하는 `draft`도 있습니다.

## 화면

| 위치 | 내용 |
| --- | --- |
| `src/pages` | 화면 |
| `src/layouts`, `src/components` | 공통 틀, 상단, 하단, 현재 위치, 검색, 사진, 그림 |
| `src/styles` | 공통 스타일(`global.scss`)과 화면별 스타일 |
| `src/scripts` | 동물 검색과 분류, 찾던 조건 유지 |

- 검색어와 분류는 주소에 남습니다. 예: `/animals/animals/?q=otter&category=mammal`
- 글꼴은 Pretendard 1.3.9(SIL OFL 1.1)를 나누어 `src/assets/fonts/pretendard`에 두었습니다. 사이트에 적힌 글자는 첫 파일에 있고, 나머지 한글은 그 글자가 화면에 나올 때만 받습니다. 글을 많이 바꿨다면 `scripts/subset-font.mjs`에 적힌 방법으로 다시 나눕니다. 사이트 이름(ANIMALS)만 Noto Serif KR을 쓰며, 빌드할 때 Google Fonts에서 내려받으므로 인터넷 연결이 필요합니다.

## 사진

`src/assets/animals/otter`의 사진은 CC BY 2.0으로 이용하며 크기를 줄이고 일부를 잘랐습니다. 촬영자는 Tomasz Baranowski, Peter Trimming, Charlie Marshall이고, 사진별 출처는 `src/content/photos`에 적고 소개 화면 아래쪽에 보여 줍니다.
