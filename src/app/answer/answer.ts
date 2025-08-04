import { Component, Input } from '@angular/core';

export interface Answer {
  text: string;
  points: number;
  revealed: boolean;
}

@Component({
  selector: 'app-answer',
  imports: [],
  templateUrl: './answer.html'
})
export class AnswerComponent {
  @Input() answer!: Answer;
  @Input() index!: number;
  @Input() onReveal!: (index: number) => void;
}
