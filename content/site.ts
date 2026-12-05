/** Facts from the user's résumé and approved portfolio discussion.
 * Add or correct facts here; nothing in the UI should invent accomplishments.
 * Phase 3 will replace these arrays with a CMS-backed data provider.
 */
export const profile = {
  name: 'Boda Shanmukh Datta',
  shortName: 'Shanmukh Datta',
  role: 'Undergraduate AI researcher · NIT Jalandhar',
  hello: 'I am Shanmukh Datta.',
  introduction: 'I am an undergraduate student at NIT Jalandhar studying Instrumentation and Control Engineering with a minor in Artificial Intelligence. I am interested in building things around AI.',
  /** Edit this text directly on GitHub to update the green chalkboard on the Home page. */
  chalkboardNote: 'Right now I am focused on building practical AI systems, wrapping up research on synthetic medical image selection and Dravidian LLM evaluation, and shipping reliable engineering prototypes.',
  email: 'bodasd.ic.24@nitj.ac.in',
  location: 'Jalandhar, India',
  school: 'Dr. B. R. Ambedkar National Institute of Technology Jalandhar',
  degree: 'B.Tech, Instrumentation and Control Engineering',
  minor: 'Artificial Intelligence',
  years: '2024–2028',
  portrait: '/images/shanmukh-hero.webp',
  gallery: [{ src:'/images/shanmukh-gallery.webp', alt:'Shanmukh standing in front of an ornate architectural facade', caption:'A page from my camera roll' }],
  resume: '/resume/Shanmukh_Datta_Resume.pdf',
  academicCv: '/resume/Shanmukh_Datta_Academic_CV.pdf',
  github: 'https://github.com/shanmukhdatta',
  linkedin: 'https://www.linkedin.com/in/Shanmukh-Datta',
  tagline: 'Stop thinking. Start doing.',
} as const;

export type Experience = { role:string; organization:string; period:string; description:string; kind:'Internship'|'Campus experience' };
export const experiences: Experience[] = [
  {role:'Quantum Research Intern', organization:'QWorld · QIntern 2026', period:'Jul 1 – Aug 15, 2026', kind:'Internship', description:'Developed QTagger+, a quantum ML pipeline for malware family classification; investigated quantum kernel concentration, redesigned QSVM readout using local pairwise measurements, and explored generative data augmentation.'},
  {role:'Intern', organization:'Infosys Springboard', period:'Sep 2025', kind:'Internship', description:'Built an AI music composition system integrating MusicGen with mood classification, genre-conditioned generation, and emotion-aware controls while exploring Indian musical styles.'},
  {role:'AI/ML Lead', organization:'Google Developer Groups on Campus · NIT Jalandhar', period:'2025 – Present', kind:'Campus experience', description:'Led hands-on workshops on AI agents and AI engineering for junior students, mentored peers in practical AI development, and helped organize campus AI community events.'},
  {role:'Operations Head', organization:'Entrepreneurship Cell · NIT Jalandhar', period:'2025 – Present', kind:'Campus experience', description:'Managed club operations and coordinated entrepreneurship workshops, student engagement activities, and competitions.'},
];

export const achievements = [
  {year:'Oct 2026', title:'AURA Published in IJERT', description:'Published "AURA: Evidence-Gated Verification of Task Completion in Multi-Step AI Agents" in IJERT, Vol. 15, Issue 10.'},
  {year:'Jul – Aug 2026', title:'QWorld — QIntern 2026', description:'Quantum Research Intern (Jul 1 – Aug 15); awarded Third Team Award for Best Presentation for QTagger+.'},
  {year:'Jun – Jul 2026', title:'Amazon ML Summer School', description:'Selected among 3,000 students nationwide for machine learning training.'},
  {year:'2026', title:'AAAI 2027 Poster Acceptance', description:'"The Scale Fallacy: Quantifying Cross-Lingual Cultural Drift Across Dravidian Languages" accepted at AAAI-27 Student Abstract and Poster Program.'},
  {year:'2026', title:'Code2Connect Hackathon', description:'National Finalist.'},
  {year:'Sep 2025', title:'Infosys Springboard Intern', description:'Built an AI music composition system with MusicGen, mood classification, and genre-conditioned generation.'},
  {year:'2025', title:'GirlScript Summer of Code', description:'Open-source contributor to graph-based AI tooling, including CodeGraphContext.'},
];

export const skills: {group:string;items:string[]}[] = [
  {group:'Languages & ML',items:['Python','TypeScript','SQL','Kotlin','PyTorch','Transformers','FinBERT','XGBoost','scikit-learn','LangGraph','QLoRA']},
  {group:'Engineering & Systems',items:['FastAPI','React','PostgreSQL','SQLite','SQLAlchemy','Alembic','Firebase','REST APIs','Docker','Jetpack Compose','Git','GitHub Actions','pytest']},
  {group:'Research & Quantum',items:['LLM evaluation','RAG','Diffusion models','Benchmark design','Mathematical optimization','Backtesting','Quantum machine learning','Qiskit']},
];

export const roadmap = [
  {phase:'NOW',title:'Verify AI agent workflows',description:'Build on my work on checking what an agent actually changed and whether it met the task requirements.'},
  {phase:'NEXT',title:'Evaluate models for Dravidian languages',description:'Study how data coverage, dialect and script affect language-model performance.'},
  {phase:'FUTURE',title:'Make experiments easier to reproduce',description:'Document the data, baselines and failure cases so others can check and build on the results.'},
];

/** Only verified credentials should be inserted here. Recognition is separate. */
export const credentials: {title:string;issuer:string;date?:string;verifyUrl?:string}[] = [];
