import { Plus, FileText, Users, BarChart3, Edit, Trash2, Eye } from 'lucide-react';
import Header from '@/components/layout/Header';
import StatCard from '@/components/dashboard/StatCard';
import { Button } from '@/components/ui/button';
import { mockExams } from '@/data/mockData';
import { Link } from 'react-router-dom';

const TeacherDashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header userType="teacher" />
      
      <main className="container px-4 py-8">
        {/* Welcome Section */}
        <div className="flex items-center justify-between mb-8 animate-fade-in">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Teacher Dashboard</h1>
            <p className="text-muted-foreground mt-1">Manage your exams and track student performance</p>
          </div>
          <Link to="/teacher/create-exam">
            <Button size="lg" className="gap-2">
              <Plus className="h-5 w-5" />
              Create New Exam
            </Button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <StatCard
              title="Total Exams"
              value={12}
              subtitle="Created by you"
              icon={FileText}
            />
          </div>
          <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <StatCard
              title="Total Students"
              value={248}
              subtitle="Enrolled"
              icon={Users}
              variant="primary"
            />
          </div>
          <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <StatCard
              title="Tests Taken"
              value={1520}
              subtitle="This month"
              icon={BarChart3}
              variant="accent"
            />
          </div>
          <div className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <StatCard
              title="Avg. Score"
              value="72%"
              subtitle="Across all tests"
              icon={BarChart3}
              variant="success"
            />
          </div>
        </div>

        {/* Exams Table */}
        <section className="animate-slide-up" style={{ animationDelay: '0.5s' }}>
          <div className="bg-card rounded-xl shadow-card border border-border/50 overflow-hidden">
            <div className="p-6 border-b border-border">
              <h2 className="text-xl font-semibold text-foreground">Your Exams</h2>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-secondary/50">
                  <tr>
                    <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">Exam Title</th>
                    <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">Subject</th>
                    <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">Questions</th>
                    <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">Duration</th>
                    <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">Attempts</th>
                    <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {mockExams.map((exam) => (
                    <tr key={exam.id} className="hover:bg-secondary/30 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-medium text-foreground">{exam.title}</div>
                        <div className="text-sm text-muted-foreground line-clamp-1">{exam.description}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                          {exam.subject}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-foreground">{exam.totalQuestions}</td>
                      <td className="px-6 py-4 text-foreground">{exam.duration} mins</td>
                      <td className="px-6 py-4 text-foreground">45</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default TeacherDashboard;
