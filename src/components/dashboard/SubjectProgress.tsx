import { Progress } from '@/components/ui/progress';

interface SubjectProgressProps {
  subjects: {
    subject: string;
    correct: number;
    total: number;
    percentage: number;
  }[];
}

const SubjectProgress = ({ subjects }: SubjectProgressProps) => {
  const getProgressColor = (percentage: number) => {
    if (percentage >= 80) return 'bg-success';
    if (percentage >= 60) return 'bg-warning';
    return 'bg-destructive';
  };

  return (
    <div className="bg-card rounded-xl p-6 shadow-card border border-border/50">
      <h3 className="font-semibold text-lg text-foreground mb-6">Subject-wise Performance</h3>
      <div className="space-y-5">
        {subjects.map((subject) => (
          <div key={subject.subject} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-foreground">{subject.subject}</span>
              <span className="text-muted-foreground">
                {subject.correct}/{subject.total} ({subject.percentage}%)
              </span>
            </div>
            <div className="relative h-2 bg-secondary rounded-full overflow-hidden">
              <div 
                className={`absolute inset-y-0 left-0 rounded-full transition-all duration-500 ${getProgressColor(subject.percentage)}`}
                style={{ width: `${subject.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SubjectProgress;
