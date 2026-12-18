import { Component, computed, input, signal } from '@angular/core';

import { Question } from '../questions-api';

@Component({
  selector: 'app-question-filter',
  template: `
    <h2>Part 3</h2>
    <label for="filter">Filter</label>
    <input id="filter" #box (input)="term.set(box.value)" />
    @for (question of matches(); track question.id) {
      <p>{{ question.text }}</p>
    } @empty {
      <p>No questions found</p>
    }
  `,
})
export class QuestionFilter {
  readonly questions = input.required<Question[]>();
  readonly term = signal('');
  readonly matches = computed(() => this.questions().filter((q) => q.text.includes(this.term())));
}
