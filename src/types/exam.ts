export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
  subject: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface Exam {
  id: string;
  title: string;
  description: string;
  duration: number; // in minutes
  totalQuestions: number;
  questions: Question[];
  subject: string;
  createdAt: Date;
  createdBy: string;
}

export interface TestResult {
  id: string;
  examId: string;
  examTitle: string;
  userId: string;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  wrongAnswers: number;
  unattempted: number;
  timeTaken: number; // in seconds
  submittedAt: Date;
  answers: UserAnswer[];
  rank?: number;
  percentile?: number;
}

export interface UserAnswer {
  questionId: string;
  selectedAnswer: number | null;
  isCorrect: boolean;
  timeTaken: number; // in seconds
}

export interface StudentStats {
  totalTests: number;
  averageScore: number;
  bestScore: number;
  totalQuestionsAttempted: number;
  correctPercentage: number;
  currentRank: number;
  totalStudents: number;
  streak: number;
  subjectWisePerformance: {
    subject: string;
    correct: number;
    total: number;
    percentage: number;
  }[];
}
