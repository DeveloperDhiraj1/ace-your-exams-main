import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Clock, ChevronLeft, ChevronRight, Flag, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { mockExams, mockQuestions } from '@/data/mockData';
import { toast } from 'sonner';

const MockTest = () => {
  const { examId } = useParams();
  const navigate = useNavigate();
  
  const exam = mockExams.find(e => e.id === examId);
  const questions = mockQuestions;
  
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(questions.length).fill(null));
  const [flagged, setFlagged] = useState<boolean[]>(new Array(questions.length).fill(false));
  const [timeLeft, setTimeLeft] = useState((exam?.duration || 30) * 60);
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getTimeColor = () => {
    if (timeLeft <= 60) return 'text-destructive';
    if (timeLeft <= 300) return 'text-warning';
    return 'text-foreground';
  };

  const selectAnswer = (optionIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = optionIndex;
    setAnswers(newAnswers);
  };

  const toggleFlag = () => {
    const newFlagged = [...flagged];
    newFlagged[currentQuestion] = !newFlagged[currentQuestion];
    setFlagged(newFlagged);
  };

  const goToQuestion = (index: number) => {
    setCurrentQuestion(index);
  };

  const handleSubmit = useCallback(() => {
    const attempted = answers.filter(a => a !== null).length;
    const correct = answers.reduce((acc, answer, idx) => {
      if (answer === questions[idx].correctAnswer) return acc + 1;
      return acc;
    }, 0);
    
    // Store result in sessionStorage for results page
    const result = {
      examId,
      examTitle: exam?.title,
      answers,
      questions,
      timeTaken: (exam?.duration || 30) * 60 - timeLeft,
      score: Math.round((correct / questions.length) * 100),
      correct,
      wrong: attempted - correct,
      unattempted: questions.length - attempted,
    };
    
    sessionStorage.setItem('lastTestResult', JSON.stringify(result));
    toast.success('Test submitted successfully!');
    navigate('/results/latest');
  }, [answers, questions, examId, exam, timeLeft, navigate]);

  const getQuestionStatus = (index: number) => {
    if (flagged[index]) return 'flagged';
    if (answers[index] !== null) return 'answered';
    if (index === currentQuestion) return 'current';
    return 'unanswered';
  };

  const statusColors = {
    answered: 'gradient-success text-success-foreground',
    flagged: 'gradient-warm text-warning-foreground',
    current: 'gradient-primary text-primary-foreground',
    unanswered: 'bg-secondary text-muted-foreground hover:bg-secondary/80',
  };

  if (!exam) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Exam not found</p>
      </div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between px-4">
          <div>
            <h1 className="font-semibold text-foreground">{exam.title}</h1>
            <p className="text-sm text-muted-foreground">Question {currentQuestion + 1} of {questions.length}</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className={`flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary ${getTimeColor()}`}>
              <Clock className="h-5 w-5" />
              <span className="font-mono text-lg font-semibold">{formatTime(timeLeft)}</span>
            </div>
            <Button variant="destructive" onClick={() => setShowSubmitDialog(true)}>
              Submit Test
            </Button>
          </div>
        </div>
      </header>

      <div className="flex-1 flex">
        {/* Question Area */}
        <main className="flex-1 p-6 lg:p-8">
          <div className="max-w-3xl mx-auto">
            <div className="bg-card rounded-xl p-6 lg:p-8 shadow-card border border-border/50 animate-fade-in">
              {/* Question */}
              <div className="flex items-start justify-between mb-6">
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                  {question.subject}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={toggleFlag}
                  className={flagged[currentQuestion] ? 'text-warning' : 'text-muted-foreground'}
                >
                  <Flag className={`h-4 w-4 mr-1 ${flagged[currentQuestion] ? 'fill-current' : ''}`} />
                  {flagged[currentQuestion] ? 'Flagged' : 'Flag'}
                </Button>
              </div>
              
              <h2 className="text-xl lg:text-2xl font-semibold text-foreground mb-8">
                {question.text}
              </h2>

              {/* Options */}
              <div className="space-y-3">
                {question.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => selectAnswer(index)}
                    className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-200 flex items-center gap-4 ${
                      answers[currentQuestion] === index
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50 hover:bg-secondary/50'
                    }`}
                  >
                    <span className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
                      answers[currentQuestion] === index
                        ? 'gradient-primary text-primary-foreground'
                        : 'bg-secondary text-muted-foreground'
                    }`}>
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span className="text-foreground font-medium">{option}</span>
                  </button>
                ))}
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
                <Button
                  variant="outline"
                  onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                  disabled={currentQuestion === 0}
                >
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Previous
                </Button>
                
                {answers[currentQuestion] !== null && (
                  <Button
                    variant="ghost"
                    onClick={() => {
                      const newAnswers = [...answers];
                      newAnswers[currentQuestion] = null;
                      setAnswers(newAnswers);
                    }}
                  >
                    Clear Selection
                  </Button>
                )}
                
                <Button
                  onClick={() => setCurrentQuestion(Math.min(questions.length - 1, currentQuestion + 1))}
                  disabled={currentQuestion === questions.length - 1}
                >
                  Next
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </div>
          </div>
        </main>

        {/* Question Navigator Sidebar */}
        <aside className="w-72 border-l border-border bg-card p-6 hidden lg:block">
          <h3 className="font-semibold text-foreground mb-4">Question Navigator</h3>
          
          <div className="grid grid-cols-5 gap-2 mb-6">
            {questions.map((_, index) => (
              <button
                key={index}
                onClick={() => goToQuestion(index)}
                className={`w-10 h-10 rounded-lg text-sm font-semibold transition-all duration-200 ${statusColors[getQuestionStatus(index)]}`}
              >
                {index + 1}
              </button>
            ))}
          </div>

          {/* Legend */}
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded gradient-success" />
              <span className="text-muted-foreground">Answered ({answers.filter(a => a !== null).length})</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded gradient-warm" />
              <span className="text-muted-foreground">Flagged ({flagged.filter(f => f).length})</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-secondary" />
              <span className="text-muted-foreground">Unanswered ({answers.filter(a => a === null).length})</span>
            </div>
          </div>
        </aside>
      </div>

      {/* Submit Dialog */}
      <Dialog open={showSubmitDialog} onOpenChange={setShowSubmitDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-warning" />
              Submit Test?
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to submit the test? You have answered {answers.filter(a => a !== null).length} out of {questions.length} questions.
              {answers.filter(a => a === null).length > 0 && (
                <span className="block mt-2 text-warning">
                  You have {answers.filter(a => a === null).length} unanswered questions.
                </span>
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowSubmitDialog(false)}>
              Continue Test
            </Button>
            <Button onClick={handleSubmit}>
              Submit Test
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MockTest;
