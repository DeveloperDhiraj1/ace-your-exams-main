import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, XCircle, MinusCircle, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { mockQuestions, mockResults, mockExams } from '@/data/mockData';

interface TestResultData {
  examId: string;
  examTitle: string;
  answers: (number | null)[];
  questions: typeof mockQuestions;
  timeTaken: number;
  score: number;
  correct: number;
  wrong: number;
  unattempted: number;
}

const ResultsPage = () => {
  const { resultId } = useParams();
  const [result, setResult] = useState<TestResultData | null>(null);
  const [showExplanations, setShowExplanations] = useState<boolean[]>([]);

  useEffect(() => {
    if (resultId === 'latest') {
      const stored = sessionStorage.getItem('lastTestResult');
      if (stored) {
        const data = JSON.parse(stored);
        setResult(data);
        setShowExplanations(new Array(data.questions.length).fill(false));
      }
    } else {
      // Load from mock results
      const mockResult = mockResults.find(r => r.id === resultId);
      if (mockResult) {
        const exam = mockExams.find(e => e.id === mockResult.examId);
        const questions = exam?.questions || mockQuestions;
        
        // Generate simulated answers based on score
        const simulatedAnswers: (number | null)[] = questions.map((q, idx) => {
          if (idx < mockResult.correctAnswers) return q.correctAnswer;
          if (idx < mockResult.correctAnswers + mockResult.wrongAnswers) {
            // Return a wrong answer
            return (q.correctAnswer + 1) % q.options.length;
          }
          return null; // unattempted
        });

        setResult({
          examId: mockResult.examId,
          examTitle: mockResult.examTitle,
          answers: simulatedAnswers,
          questions,
          timeTaken: mockResult.timeTaken,
          score: mockResult.score,
          correct: mockResult.correctAnswers,
          wrong: mockResult.wrongAnswers,
          unattempted: mockResult.unattempted,
        });
        setShowExplanations(new Array(questions.length).fill(false));
      }
    }
  }, [resultId]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-destructive';
  };

  const getScoreGradient = (score: number) => {
    if (score >= 80) return 'gradient-success';
    if (score >= 60) return 'gradient-warm';
    return 'bg-destructive';
  };

  const toggleExplanation = (index: number) => {
    const newShow = [...showExplanations];
    newShow[index] = !newShow[index];
    setShowExplanations(newShow);
  };

  if (!result) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">No result data found</p>
          <Link to="/">
            <Button>Go to Dashboard</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur">
        <div className="container flex h-16 items-center px-4">
          <Link to="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="ml-4">
            <h1 className="font-semibold text-foreground">Test Results</h1>
            <p className="text-sm text-muted-foreground">{result.examTitle}</p>
          </div>
        </div>
      </header>

      <main className="container px-4 py-8 max-w-5xl">
        {/* Score Summary */}
        <div className={`rounded-2xl p-8 mb-8 text-center ${getScoreGradient(result.score)} text-primary-foreground animate-scale-in`}>
          <h2 className="text-5xl lg:text-6xl font-bold mb-2">{result.score}%</h2>
          <p className="text-xl opacity-90">
            {result.score >= 80 ? 'Excellent Performance! 🎉' : 
             result.score >= 60 ? 'Good Job! Keep Practicing 💪' : 
             'Keep Learning! You Got This 📚'}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-card rounded-xl p-5 shadow-card border border-border/50 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-success/10 text-success">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <span className="text-sm text-muted-foreground">Correct</span>
            </div>
            <p className="text-2xl font-bold text-foreground">{result.correct}</p>
          </div>
          
          <div className="bg-card rounded-xl p-5 shadow-card border border-border/50 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-destructive/10 text-destructive">
                <XCircle className="h-5 w-5" />
              </div>
              <span className="text-sm text-muted-foreground">Wrong</span>
            </div>
            <p className="text-2xl font-bold text-foreground">{result.wrong}</p>
          </div>
          
          <div className="bg-card rounded-xl p-5 shadow-card border border-border/50 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-muted text-muted-foreground">
                <MinusCircle className="h-5 w-5" />
              </div>
              <span className="text-sm text-muted-foreground">Skipped</span>
            </div>
            <p className="text-2xl font-bold text-foreground">{result.unattempted}</p>
          </div>
          
          <div className="bg-card rounded-xl p-5 shadow-card border border-border/50 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <Clock className="h-5 w-5" />
              </div>
              <span className="text-sm text-muted-foreground">Time Taken</span>
            </div>
            <p className="text-2xl font-bold text-foreground">{formatTime(result.timeTaken)}</p>
          </div>
        </div>

        {/* Question-wise Analysis */}
        <section className="animate-slide-up" style={{ animationDelay: '0.5s' }}>
          <h2 className="text-xl font-semibold text-foreground mb-6">Question-wise Analysis</h2>
          
          <div className="space-y-4">
            {result.questions.map((question, index) => {
              const userAnswer = result.answers[index];
              const isCorrect = userAnswer === question.correctAnswer;
              const isSkipped = userAnswer === null;
              
              return (
                <div 
                  key={question.id}
                  className="bg-card rounded-xl p-6 shadow-card border border-border/50"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold shrink-0 ${
                      isSkipped ? 'bg-muted text-muted-foreground' :
                      isCorrect ? 'gradient-success text-success-foreground' :
                      'bg-destructive text-destructive-foreground'
                    }`}>
                      {index + 1}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <h3 className="font-medium text-foreground">{question.text}</h3>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium shrink-0 ${
                          isSkipped ? 'bg-muted text-muted-foreground' :
                          isCorrect ? 'bg-success/10 text-success' :
                          'bg-destructive/10 text-destructive'
                        }`}>
                          {isSkipped ? 'Skipped' : isCorrect ? 'Correct' : 'Incorrect'}
                        </span>
                      </div>
                      
                      <div className="grid gap-2 sm:grid-cols-2 mb-4">
                        {question.options.map((option, optIndex) => {
                          const isUserAnswer = userAnswer === optIndex;
                          const isCorrectAnswer = question.correctAnswer === optIndex;
                          
                          return (
                            <div
                              key={optIndex}
                              className={`p-3 rounded-lg flex items-center gap-3 ${
                                isCorrectAnswer ? 'bg-success/10 border-2 border-success' :
                                isUserAnswer && !isCorrect ? 'bg-destructive/10 border-2 border-destructive' :
                                'bg-secondary/50'
                              }`}
                            >
                              <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold ${
                                isCorrectAnswer ? 'bg-success text-success-foreground' :
                                isUserAnswer && !isCorrect ? 'bg-destructive text-destructive-foreground' :
                                'bg-muted text-muted-foreground'
                              }`}>
                                {String.fromCharCode(65 + optIndex)}
                              </span>
                              <span className="text-sm text-foreground">{option}</span>
                              {isCorrectAnswer && (
                                <CheckCircle2 className="h-4 w-4 text-success ml-auto" />
                              )}
                              {isUserAnswer && !isCorrect && (
                                <XCircle className="h-4 w-4 text-destructive ml-auto" />
                              )}
                            </div>
                          );
                        })}
                      </div>
                      
                      {question.explanation && (
                        <div>
                          <button
                            onClick={() => toggleExplanation(index)}
                            className="text-sm text-primary font-medium hover:underline"
                          >
                            {showExplanations[index] ? 'Hide Explanation' : 'Show Explanation'}
                          </button>
                          {showExplanations[index] && (
                            <p className="mt-2 p-4 bg-secondary/50 rounded-lg text-sm text-muted-foreground">
                              {question.explanation}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Action Buttons */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <Link to="/">
            <Button variant="outline" size="lg">
              Back to Dashboard
            </Button>
          </Link>
          <Link to={`/test/${result.examId}`}>
            <Button size="lg">
              Retake Test
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
};

export default ResultsPage;
