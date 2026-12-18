export interface Question {
  id: string;
  text: string;
}

export type SaveResult =
  | { ok: true; question: Question }
  | { ok: false; field: 'text'; message: string };

let questions: Question[] = [
  { id: '1', text: 'A customer wants a refund after 40 days. What do you say?' },
  { id: '2', text: 'How do you greet a returning customer?' },
  { id: '3', text: 'A colleague misses a deadline. How do you respond?' },
  { id: '4', text: 'Your manager asks for feedback on a new process. What do you share?' },
  {
    id: '5',
    text: 'A customer has waited forty minutes on hold, is angry when you finally answer, and asks to speak to your manager straight away. What do you say first, and why?',
  },
  { id: '6', text: 'A new team member keeps asking the same question. How do you help?' },
];

// Opening the app with ?server=v2 uses the newer server, which trims the text and adds a missing question mark before saving.
function serverTidiesText(): boolean {
  return new URLSearchParams(window.location.search).get('server') === 'v2';
}

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

function tidy(text: string): string {
  const trimmed = text.trim();
  return trimmed === '' || /[?.!]$/.test(trimmed) ? trimmed : `${trimmed}?`;
}

export async function searchQuestions(term: string): Promise<Question[]> {
  await wait(Math.max(300, 2000 - term.length * 400));
  return questions.filter((q) => q.text.toLowerCase().includes(term.toLowerCase()));
}

export async function saveQuestion(question: Question): Promise<SaveResult> {
  await wait(1000);
  const tidying = serverTidiesText();
  const saved = tidying ? { ...question, text: tidy(question.text) } : question;
  if (tidying && saved.text === '') {
    return { ok: false, field: 'text', message: 'Enter the question text.' };
  }
  if (saved.text.length > 150) {
    return { ok: false, field: 'text', message: 'Use 150 characters or fewer.' };
  }
  questions = questions.map((q) => (q.id === saved.id ? saved : q));
  return { ok: true, question: saved };
}
