import { Clock, CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TestResult } from '@/types/exam';
import { Link } from 'react-router-dom';

interface RecentTestCardProps {
  result: TestResult;
}

const RecentTestCard = ({ result }: RecentTestCardProps) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(date));
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-destructive';
  };

  return (
    <div className="bg-card rounded-xl p-5 shadow-card hover:shadow-card-hover transition-all duration-300 border border-border/50">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h4 className="font-semibold text-foreground">{result.examTitle}</h4>
          <p className="text-sm text-muted-foreground">{formatDate(result.submittedAt)}</p>
        </div>
        <div className={`text-2xl font-bold ${getScoreColor(result.score)}`}>
          {result.score}%
        </div>
      </div>
      
      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
        <div className="flex items-center gap-1.5">
          <Clock className="h-4 w-4" />
          <span>{formatTime(result.timeTaken)}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <CheckCircle2 className="h-4 w-4 text-success" />
          <span>{result.correctAnswers} correct</span>
        </div>
        <div className="flex items-center gap-1.5">
          <XCircle className="h-4 w-4 text-destructive" />
          <span>{result.wrongAnswers} wrong</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {result.rank && (
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
              Rank #{result.rank}
            </span>
          )}
          {result.percentile && (
            <span className="text-sm text-muted-foreground">
              {result.percentile}th percentile
            </span>
          )}
        </div>
        <Link to={`/results/${result.id}`}>
          <Button variant="ghost" size="sm" className="group">
            View Analysis
            <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default RecentTestCard;
