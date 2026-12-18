import { useState } from 'react';

import { Question } from './questions-api';

interface QuestionRowProps {
  question: Question;
  editing: boolean;
  onEdit: () => void;
  onCancel: () => void;
  onSaved: (question: Question) => void;
}

export function QuestionRow({ question, editing, onEdit, onCancel, onSaved }: QuestionRowProps) {
  const [draft, setDraft] = useState(question.text);
  const textId = `question-text-${question.id}`;

  function startEdit() {
    setDraft(question.text);
    onEdit();
  }

  function cancel() {
    setDraft(question.text);
    onCancel();
  }

  function save() {
    // Part 2 starts here.
  }

  return (
    <article className="row">
      {editing ? (
        <div className="editor">
          <label htmlFor={textId}>Question text</label>
          <textarea id={textId} rows={3} value={draft} onChange={(event) => setDraft(event.target.value)} />
          <p className="hint">{draft.length} characters</p>
          <div className="actions">
            <button type="button" className="primary" onClick={save}>
              Save
            </button>
            <button type="button" onClick={cancel}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          <p className="text">{question.text}</p>
          <button type="button" onClick={startEdit}>
            Edit
          </button>
        </>
      )}
    </article>
  );
}
