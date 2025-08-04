import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Answer {
  text: string;
  points: number;
}

export interface QuestionData {
  id: number;
  question: string;
  answers: Answer[];
}

export interface GameData {
  questions: QuestionData[];
}

@Injectable({
  providedIn: 'root',
})
export class QuestionDataService {
  private readonly gameData: GameData = {
    questions: [
      {
        id: 1,
        question: 'Name something you might find in a kitchen.',
        answers: [
          { text: 'Refrigerator', points: 35 },
          { text: 'Microwave', points: 25 },
          { text: 'Stove', points: 20 },
          { text: 'Sink', points: 10 },
          { text: 'Dishwasher', points: 5 },
          { text: 'Coffee Maker', points: 3 },
          { text: 'Toaster', points: 1 },
          { text: 'Blender', points: 1 },
        ],
      },
      {
        id: 2,
        question: "Name something people do when they're bored.",
        answers: [
          { text: 'Watch TV', points: 40 },
          { text: 'Play on Phone', points: 25 },
          { text: 'Read a Book', points: 15 },
          { text: 'Take a Nap', points: 10 },
          { text: 'Exercise', points: 5 },
          { text: 'Cook', points: 3 },
          { text: 'Clean', points: 1 },
          { text: 'Call Someone', points: 1 },
        ],
      },
      {
        id: 3,
        question: 'Name something you might find in a bathroom.',
        answers: [
          { text: 'Toilet', points: 30 },
          { text: 'Sink', points: 25 },
          { text: 'Shower', points: 20 },
          { text: 'Mirror', points: 10 },
          { text: 'Towel', points: 8 },
          { text: 'Toilet Paper', points: 5 },
          { text: 'Soap', points: 1 },
          { text: 'Toothbrush', points: 1 },
        ],
      },
      {
        id: 4,
        question: 'Name something people do to relax.',
        answers: [
          { text: 'Watch TV', points: 35 },
          { text: 'Take a Bath', points: 25 },
          { text: 'Read', points: 15 },
          { text: 'Listen to Music', points: 12 },
          { text: 'Exercise', points: 8 },
          { text: 'Meditate', points: 3 },
          { text: 'Drink Tea', points: 1 },
          { text: 'Go for a Walk', points: 1 },
        ],
      },
      {
        id: 5,
        question: "Name something people do when they're stressed.",
        answers: [
          { text: 'Eat', points: 30 },
          { text: 'Exercise', points: 25 },
          { text: 'Talk to Someone', points: 20 },
          { text: 'Take Deep Breaths', points: 12 },
          { text: 'Listen to Music', points: 8 },
          { text: 'Take a Bath', points: 3 },
          { text: 'Cry', points: 1 },
          { text: 'Go for a Walk', points: 1 },
        ],
      },
    ],
  };

  constructor() {
    // Service initialization if needed
  }

  /**
   * Get all questions data
   */
  getGameData(): Observable<GameData> {
    return of(this.gameData);
  }

  /**
   * Get a specific question by index
   */
  getQuestion(index: number): Observable<QuestionData | null> {
    if (index >= 0 && index < this.gameData.questions.length) {
      return of(this.gameData.questions[index]);
    }
    return of(null);
  }

  /**
   * Get total number of questions
   */
  getTotalQuestions(): number {
    return this.gameData.questions.length;
  }

  /**
   * Add a new question to the game data
   */
  addQuestion(question: QuestionData): void {
    question.id = this.gameData.questions.length + 1;
    this.gameData.questions.push(question);
  }

  /**
   * Update an existing question
   */
  updateQuestion(id: number, updatedQuestion: QuestionData): boolean {
    const index = this.gameData.questions.findIndex((q) => q.id === id);
    if (index !== -1) {
      this.gameData.questions[index] = { ...updatedQuestion, id };
      return true;
    }
    return false;
  }

  /**
   * Remove a question by ID
   */
  removeQuestion(id: number): boolean {
    const index = this.gameData.questions.findIndex((q) => q.id === id);
    if (index !== -1) {
      this.gameData.questions.splice(index, 1);
      return true;
    }
    return false;
  }
}
