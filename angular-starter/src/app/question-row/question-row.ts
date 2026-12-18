import { Component, input, output, signal } from '@angular/core';

import { Question } from '../questions-api';

@Component({
  selector: 'app-question-row',
  templateUrl: './question-row.html',
  styleUrl: './question-row.css',
})
export class QuestionRow {
  readonly question = input.required<Question>();
  readonly editing = input(false);
  readonly edit = output<void>();
  readonly cancelEdit = output<void>();
  readonly saved = output<Question>();

  protected readonly draft = signal('');

  protected startEdit(): void {
    this.draft.set(this.question().text);
    this.edit.emit();
  }

  protected cancel(): void {
    this.draft.set(this.question().text);
    this.cancelEdit.emit();
  }

  protected save(): void {
    // Part 2 starts here.
  }
}
