export type BlogPost = {slug:string;title:string;description:string;date:string;category:string;body:string};
export const blogPosts: BlogPost[] = [
  {
    slug: 'when-did-the-agent-finish',
    title: 'When did the agent actually finish?',
    description: 'A note on checking the result of a multi-step AI workflow.',
    date: '2026-12-04',
    category: 'AI agents',
    body: 'Suppose an agent is asked to update a database record and write a report. Both tools can return success while the agent changes the wrong record or writes an empty file. A better test starts with the expected outcome. Read the record back, open the report, and check whether anything outside the task changed. If a check cannot observe the relevant state, the outcome is still uncertain. That distinction is the idea behind my AURA paper.',
  },
  {
    slug: 'evaluating-dravidian-language-models',
    title: 'What should we measure in Dravidian language models?',
    description: 'Where I’d start with an evaluation for languages with limited training data.',
    date: '2026-12-04',
    category: 'Low-resource NLP',
    body: 'I’d start with a small test set for each language and report each result alongside the overall score. Short examples are enough to ask specific questions. Does the model preserve names? Can it handle informal writing or a sentence that switches into English? I’d also record which scripts and dialects are represented and where examples are scarce. That makes it easier to see who the test covers and which errors deserve a closer look.',
  },
];
