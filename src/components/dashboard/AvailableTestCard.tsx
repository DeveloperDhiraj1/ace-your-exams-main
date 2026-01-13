import { Clock, FileQuestion, ArrowRight, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Exam } from '@/types/exam';
import { Link } from 'react-router-dom';

interface AvailableTestCardProps {
  exam: Exam;
}

const AvailableTestCard = ({ exam }: AvailableTestCardProps) => {
  return (
    <div className="bg-card rounded-xl p-5 shadow-card hover:shadow-card-hover transition-all duration-300 border border-border/50 group">
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:gradient-primary group-hover:text-primary-foreground transition-all duration-300">
          <BookOpen className="h-6 w-6" />
        </div>
        <div className="flex-1">
          <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
            {exam.title}
          </h4>
          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
            {exam.description}
          </p>
          
          <div className="flex items-center gap-4 mt-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              <span>{exam.duration} mins</span>
            </div>
            <div className="flex items-center gap-1.5">
              <FileQuestion className="h-4 w-4" />
              <span>{exam.totalQuestions} questions</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-5 pt-4 border-t border-border flex items-center justify-between">
        <span className="px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium">
          {exam.subject}
        </span>
        <Link to={`/test/${exam.id}`}>
          <Button size="sm" className="group/btn">
            Start Test
            <ArrowRight className="h-4 w-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default AvailableTestCard;
