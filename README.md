# 🎧 READMIX
> READMIX는 나만의 독서 취향을 발견하고, 책으로 플레이리스트를 만드는 도서 큐레이션 서비스입니다.

## ✨ 주요 기능
- 도서 베스트셀러 및 스테디셀러 조회
- 도서 검색 및 상세 정보 확인
- 나만의 도서 라이브러리 관리
- 최대 5권의 도서로 나만의 MIXTAPE 생성
- 다른 사용자의 MIXTAPE 탐색

## 🛠 사용 기술
- Next.js (App Router), TypeScript, Tailwind CSS
  
## 📅 주차별 진행 상황
- 1주차 (12/06): 서비스 방향 잡기, book 타입 정의와 컴포넌트 일부 작성
- 2주차 (12/13): main화면 구성, bookList와 bookDetail 컴포넌트 작성
- 3주차 (12/21): my-library와 my-mixtape 페이지 구현, 도서 공개 api 연결 및 수정

## 🔥 기억에 남는 이슈
- 이슈1 : my-library와 my-mix-tape 구현 중 useEffect안에서 localStorage get()으로 item을 가져온 후 setState를 호출하니 set-state-in-effect 경고가 뜸
          -> Effect 실행 직후 동기적으로 상태를 변경하면서 추가 렌더링이 발생하고, React의 최신 ESLint 규칙은 이런 불필요한 연쇄 렌더링을 방지하기 위해 경고를 줌
          -> React의 useSyncExternalStore를 활용하거나, 초기 렌더링 이후 별도의 상태 초기화 전략을 사용하는 해결방안이 있으나 추후 수정 예정
