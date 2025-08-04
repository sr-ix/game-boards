import { Component, signal, OnInit, inject } from '@angular/core';
import { QuestionDataService } from '../services/question-data';
import { AnswerComponent, Answer } from '../answer/answer.js';
import { ConfirmButtonComponent, ConfirmButtonConfig } from '../confirm-button/confirm-button.js';

@Component({
  selector: 'app-board',
  standalone: true,
  imports: [AnswerComponent, ConfirmButtonComponent],
  templateUrl: './board.html',
})
export class BoardComponent implements OnInit {
  protected readonly question = signal('Loading...');
  protected readonly answers = signal<Answer[]>([]);
  protected readonly currentQuestionIndex = signal(0);
  protected readonly loading = signal(true);
  protected readonly error = signal<string | null>(null);

  protected readonly maxAnswers = signal(8);
  protected readonly minAnswers = signal(6);

  private readonly questionDataService = inject(QuestionDataService);

  ngOnInit(): void {
    this.loadGameData();
  }

  protected loadGameData(): void {
    this.questionDataService.getGameData().subscribe({
      next: () => {
        this.loadQuestion(0);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error loading game data:', err);
        this.error.set('Failed to load game data');
        this.loading.set(false);
      },
    });
  }

  private loadQuestion(index: number): void {
    this.questionDataService.getQuestion(index).subscribe({
      next: (questionData) => {
        if (questionData) {
          this.question.set(questionData.question);

          const answersWithRevealed = questionData.answers.map((answer) => ({
            ...answer,
            revealed: false,
          }));

          this.answers.set(answersWithRevealed);
          this.currentQuestionIndex.set(index);
        }
      },
      error: (err) => {
        console.error('Error loading question:', err);
        this.error.set('Failed to load question');
      },
    });
  }

  nextQuestion(): void {
    const nextIndex =
      (this.currentQuestionIndex() + 1) %
      this.questionDataService.getTotalQuestions();
    this.loadQuestion(nextIndex);
  }

  previousQuestion(): void {
    const prevIndex = this.currentQuestionIndex() - 1;
    const newIndex =
      prevIndex < 0
        ? this.questionDataService.getTotalQuestions() - 1
        : prevIndex;
    this.loadQuestion(newIndex);
  }

  revealAnswer(index: number): void {
    const currentAnswers = this.answers();
    if (index >= 0 && index < currentAnswers.length) {
      currentAnswers[index].revealed = true;
      this.answers.set([...currentAnswers]);
    }
  }

  resetBoard(): void {
    const currentAnswers = this.answers();
    currentAnswers.forEach((answer) => (answer.revealed = false));
    this.answers.set([...currentAnswers]);
  }

  get totalPoints(): number {
    return this.answers().reduce((total, answer) => total + answer.points, 0);
  }

  get revealedPoints(): number {
    return this.answers()
      .filter((answer) => answer.revealed)
      .reduce((total, answer) => total + answer.points, 0);
  }

  get questionNumber(): number {
    return this.currentQuestionIndex() + 1;
  }

  get totalQuestions(): number {
    return this.questionDataService.getTotalQuestions();
  }

  get previousButtonConfig(): ConfirmButtonConfig {
    return {
      text: '← Previous',
      confirmText: 'Are you sure you want to go to the previous question? Any revealed answers will be lost.',
      color: 'blue'
    };
  }

  get nextButtonConfig(): ConfirmButtonConfig {
    return {
      text: 'Next →',
      confirmText: 'Are you sure you want to go to the next question? Any revealed answers will be lost.',
      color: 'blue'
    };
  }

  get resetButtonConfig(): ConfirmButtonConfig {
    return {
      text: 'Reset Board',
      confirmText: 'Are you sure you want to reset the board? All revealed answers will be hidden.',
      color: 'red',
      disabledConditions: [() => this.revealedPoints === 0]
    };
  }
}
