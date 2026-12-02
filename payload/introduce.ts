import { IIntroduce } from '../component/introduce/IIntroduce';
import { lastestUpdatedAt } from '../package.json';

const introduce: IIntroduce.Payload = {
  disable: false,

  contents: [
    'Java와 Spring Boot를 기반으로 유지보수하기 좋은 시스템을 설계하고 개발하는 데 관심이 있습니다. 사용자 445명이 쓴 대학 축제 소개팅 웹앱에서 백엔드와 인프라를 맡아, 행사 전 실제 운영 환경에서 부하 테스트로 병목을 찾아 개선하고 운영 중 장애에 대응했습니다. 금융교육 서비스의 RAG 기반 AI 서버에서는 검색과 근거의 품질을 지표로 재며 개선했습니다.',
    '설계를 고를 때는 각 대안이 주는 이득보다 감수해야 할 손해를 먼저 따집니다. 협업할 때는 설계 의도를 문서로 남기고 테스트 코드로 변경에 대한 안정성을 확보하는 것을 중요하게 생각합니다. 현재 객체지향 설계를 공부하고 있으며 요구사항이 바뀌어도 각 구조에 미치는 영향이 적고 확장하기 쉬운 서비스를 만드는 개발자가 되는 것이 목표입니다.',
  ],
  sign: '고현석',
  latestUpdated: lastestUpdatedAt,
};

export default introduce;
