import { Component, signal } from '@angular/core';

import { QuestionFilter } from './question-filter/question-filter';
import { QuestionRow } from './question-row/question-row';
import { Question, searchQuestions } from './questions-api';

type View = 'review' | 'part3';

@Component({
  selector: 'app-root',
  imports: [QuestionRow, QuestionFilter],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly view = signal<View>('review');
  protected readonly term = signal('');
  protected readonly questions = signal<Question[]>([]);
  protected readonly loading = signal(false);
  protected readonly editingId = signal<string | null>(null);

  protected readonly part3Questions: Question[] = [
    { id: 'a', text: 'How do you greet a returning customer?' },
    { id: 'b', text: 'A Customer is upset about a late delivery. What do you do?' },
    { id: 'c', text: 'How do you give feedback to a colleague?' },
  ];

  constructor() {
    this.search('');
  }

  protected search(term: string): void {
    this.term.set(term);
    this.loading.set(true);
    searchQuestions(term).then((results) => {
      this.questions.set(results);
      this.loading.set(false);
    });
  }

  protected onSaved(saved: Question): void {
    // Part 2: called with the question the server saved.
  }
}
