import { ISkill } from '../component/skill/ISkill';

const language: ISkill.Skill = {
  category: 'Language',
  items: [{ title: 'Java' }, { title: 'JavaScript' }, { title: 'Python' }],
};

const framework: ISkill.Skill = {
  category: 'Framework',
  items: [
    { title: 'Spring Legacy' },
    { title: 'Spring Boot' },
    { title: 'Spring Data JPA' },
    { title: 'MyBatis' },
  ],
};

const database: ISkill.Skill = {
  category: 'Database',
  items: [{ title: 'MySQL' }, { title: 'Redis' }, { title: 'Flyway' }],
};

const ai: ISkill.Skill = {
  category: 'AI',
  items: [{ title: 'RAG' }],
};

const infra: ISkill.Skill = {
  category: 'Infra',
  items: [{ title: 'AWS' }, { title: 'Docker' }, { title: 'GitHub Actions(CI/CD)' }],
};

const skill: ISkill.Payload = {
  disable: false,
  skills: [language, framework, database, ai, infra],
};

export default skill;
