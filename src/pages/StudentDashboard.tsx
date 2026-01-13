import { Target, Award, TrendingUp, FileCheck } from 'lucide-react';
import Header from '@/components/layout/Header';
import StatCard from '@/components/dashboard/StatCard';
import RecentTestCard from '@/components/dashboard/RecentTestCard';
import SubjectProgress from '@/components/dashboard/SubjectProgress';
import AvailableTestCard from '@/components/dashboard/AvailableTestCard';
import RankCard from '@/components/dashboard/RankCard';
import { mockExams, mockResults, mockStudentStats } from '@/data/mockData';

const StudentDashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header userType="student" />
      
      <main className="container px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-foreground">Welcome back, Student! 👋</h1>
          <p className="text-muted-foreground mt-1">Track your progress and ace your exams</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <StatCard
              title="Tests Taken"
              value={mockStudentStats.totalTests}
              subtitle="This month"
              icon={FileCheck}
              trend={{ value: 12, isPositive: true }}
            />
          </div>
          <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <StatCard
              title="Average Score"
              value={`${mockStudentStats.averageScore}%`}
              subtitle="Across all tests"
              icon={Target}
              variant="primary"
            />
          </div>
          <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <StatCard
              title="Best Score"
              value={`${mockStudentStats.bestScore}%`}
              subtitle="Personal best"
              icon={Award}
              variant="accent"
            />
          </div>
          <div className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <StatCard
              title="Accuracy"
              value={`${mockStudentStats.correctPercentage}%`}
              subtitle={`${mockStudentStats.totalQuestionsAttempted} questions`}
              icon={TrendingUp}
              variant="success"
            />
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Available Tests */}
            <section className="animate-slide-up" style={{ animationDelay: '0.5s' }}>
              <h2 className="text-xl font-semibold text-foreground mb-4">Available Mock Tests</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {mockExams.map((exam) => (
                  <AvailableTestCard key={exam.id} exam={exam} />
                ))}
              </div>
            </section>

            {/* Recent Tests */}
            <section className="animate-slide-up" style={{ animationDelay: '0.6s' }}>
              <h2 className="text-xl font-semibold text-foreground mb-4">Recent Tests</h2>
              <div className="space-y-4">
                {mockResults.map((result) => (
                  <RecentTestCard key={result.id} result={result} />
                ))}
              </div>
            </section>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <div className="animate-slide-up" style={{ animationDelay: '0.7s' }}>
              <RankCard 
                rank={mockStudentStats.currentRank} 
                totalStudents={mockStudentStats.totalStudents}
                streak={mockStudentStats.streak}
              />
            </div>
            <div className="animate-slide-up" style={{ animationDelay: '0.8s' }}>
              <SubjectProgress subjects={mockStudentStats.subjectWisePerformance} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;
