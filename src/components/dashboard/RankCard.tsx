import { Trophy, TrendingUp, Users } from 'lucide-react';

interface RankCardProps {
  rank: number;
  totalStudents: number;
  streak: number;
}

const RankCard = ({ rank, totalStudents, streak }: RankCardProps) => {
  return (
    <div className="gradient-hero rounded-xl p-6 text-primary-foreground relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
      
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-xl bg-white/20">
            <Trophy className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm opacity-80">Your Ranking</p>
            <h3 className="text-3xl font-bold">#{rank}</h3>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 opacity-70" />
            <span className="text-sm opacity-80">out of {totalStudents} students</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20">
            <TrendingUp className="h-4 w-4" />
            <span className="text-sm font-medium">{streak} day streak 🔥</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RankCard;
