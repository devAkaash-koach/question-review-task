import { useEffect, useState } from 'react';

import { QuestionRow } from './QuestionRow';
import { Question, searchQuestions } from './questions-api';

export function App() {
  const [term, setTerm] = useState('');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    searchQuestions(term).then((results) => {
      setQuestions(results);
      setLoading(false);
    });
  }, [term]);

  function handleSaved(saved: Question) {
    // Part 2: called with the question the server saved.
  }

  return (
    <>
      <header className="page-header">
        <h1>Question review</h1>
      </header>

      <main>
        <div className="search">
          <label htmlFor="search">Search questions</label>
          <input id="search" type="search" value={term} onChange={(event) => setTerm(event.target.value)} />
          {loading && (
            <p className="status" role="status">
              Loading…
            </p>
          )}
        </div>

        <ul className="question-list">
          {questions.map((question) => (
            <li key={question.id}>
              <QuestionRow
                question={question}
                editing={editingId === question.id}
                onEdit={() => setEditingId(question.id)}
                onCancel={() => setEditingId(null)}
                onSaved={handleSaved}
              />
            </li>
          ))}
          {!loading && questions.length === 0 && <li className="empty">No questions found</li>}
        </ul>
      </main>
    </>
  );
}
