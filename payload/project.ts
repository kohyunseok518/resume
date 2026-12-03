import { IProject } from '../component/project/IProject';

const project: IProject.Payload = {
  disable: false,
  list: [
    {
      title: '콕찔러보기 | 대학 축제 소개팅 서비스',
      startedAt: '2026-09',
      endedAt: '2026-10',
      where: '팀장 | 백엔드, 인프라, 프론트 API 연동 | 실제 운영 2026.09.30 ~ 10.02',
      descriptions: [
        { content: 'GitHub Organization:', postHref: 'https://github.com/seoil-power-rangers' },
        {
          content: '실서비스 운영: 축제 3일 가입자 445명, 매칭 463건, 채팅 6,156건',
          weight: 'MEDIUM',
        },
        {
          content:
            '부하 병목 제거: 쿼리별 DB 시간을 재서 탐색 목록 10초 캐시, p95 0.98초 → 0.19초 (900명 부하 테스트)',
        },
        {
          content:
            '동시성 제어: 행사 전체 콕 한도 검사를 잠금 앞으로 옮겨 처리 한계 초당 40~50건 → 60~90건',
        },
        {
          content:
            '장애 대응: 첫날 웹 푸시 실패를 로그로 추적해 운영 시간 종료 후 수정, 회귀 테스트 추가',
        },
        {
          content:
            '운영 종료 후 리팩토링: 콕 목록 조회 API의 DB 조회를 5개에서 3개로 줄이고, 부하 테스트로 DB 조회 수 39% 감소 확인',
        },
        {
          content:
            '기술스택: Java, Spring Boot, JPA, MySQL, Redis, WebSocket(STOMP), Flyway, AWS, GitHub Actions, Next.js',
        },
      ],
    },
    {
      title: 'FirstFolio | RAG 기반 금융교육 서비스',
      startedAt: '2026-07',
      endedAt: '2026-08',
      where: "KB IT's Your Life 7기 팀 프로젝트(5인) | AI 서버 전담, 인프라",
      descriptions: [
        { content: 'GitHub Organization:', postHref: 'https://github.com/KB7-25-2' },
        { content: 'GitHub Repo:', postHref: 'https://github.com/KB7-25-2/FirstFolio-AI' },
        {
          content:
            '청킹 개선: 근거가 제목 조각으로 잘리는 원인을 찾아 교과서 구조 기반 병합, 쓸 수 있는 근거 60% → 91%',
        },
        {
          content:
            '과적합 검증: 지표를 올린 가중치 후보를 별도 질문 26개로 재검증, Hit@5 하락을 확인해 채택하지 않음',
        },
        {
          content:
            '환각 차단: 검색된 청크의 문장만 고르는 응답 스키마와 4단계 검증으로 근거 없는 인용 차단',
        },
        {
          content:
            '색인 정합성: MySQL 청크 수와 FAISS 벡터 수를 비교하는 검사로 색인 누락 재발 방지',
        },
        {
          content: '기술스택: Python, FastAPI, BM25(Kiwi), FAISS, MySQL, S3, Docker',
        },
      ],
    },
  ],
};

export default project;
