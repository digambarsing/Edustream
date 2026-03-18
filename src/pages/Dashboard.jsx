import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCourse } from '../context/CourseContext';
import { BarChart3, BookOpen, Plus, TrendingUp, AlertCircle } from 'lucide-react';
import Button from '../components/Button';
import CourseCard from '../components/CourseCard';

export default function Dashboard() {
  const { user } = useAuth();
  const { courses } = useCourse();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-white mb-2">Access Denied</h1>
          <p className="text-gray-400 mb-6">Please log in to view your dashboard.</p>
          <Button onClick={() => navigate('/login')}>Login</Button>
        </div>
      </div>
    );
  }

  const userCourses = courses.filter(c => c.instructorId === user.id);
  const enrolledCourses = courses.slice(0, 3); // Simulated enrolled courses

  const stats = [
    { icon: <BookOpen className="w-6 h-6" />, label: 'Created Courses', value: userCourses.length },
    { icon: <TrendingUp className="w-6 h-6" />, label: 'Total Learners', value: courses.reduce((sum, c) => sum + c.enrolledCount, 0) },
    { icon: <BarChart3 className="w-6 h-6" />, label: 'Avg Rating', value: (courses.reduce((sum, c) => sum + c.rating, 0) / courses.length).toFixed(1) },
  ];

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Header */}
      <section className="bg-card-bg border-b border-border-color py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">Welcome, {user.name}!</h1>
              <p className="text-gray-400 text-lg">
                {user.userType === 'instructor' ? 'Manage your courses and track learner progress' : 'Continue learning where you left off'}
              </p>
            </div>
            {user.userType === 'instructor' && (
              <Link to="/create-course">
                <Button variant="primary" className="flex items-center gap-2">
                  <Plus size={20} />
                  Create Course
                </Button>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {stats.map((stat, i) => (
              <div key={i} className="bg-card-bg rounded-lg border border-border-color p-6 hover:border-primary transition">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-primary">{stat.icon}</div>
                </div>
                <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-white">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {user.userType === 'instructor' ? (
          <>
            {/* Instructor View */}
            <div>
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-white mb-2">Your Courses</h2>
                <p className="text-gray-400">
                  {userCourses.length === 0
                    ? "You haven't created any courses yet"
                    : `You have ${userCourses.length} course${userCourses.length !== 1 ? 's' : ''}`}
                </p>
              </div>

              {userCourses.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {userCourses.map(course => (
                    <CourseCard key={course.id} course={course} />
                  ))}
                </div>
              ) : (
                <div className="bg-card-bg rounded-lg border border-border-color p-12 text-center">
                  <BookOpen className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                  <p className="text-gray-400 text-lg mb-6">Get started by creating your first course</p>
                  <Link to="/create-course">
                    <Button variant="primary">Create Your First Course</Button>
                  </Link>
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            {/* Learner View */}
            <div>
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-white mb-2">Continue Learning</h2>
                <p className="text-gray-400">Resume your learning journey</p>
              </div>

              {enrolledCourses.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {enrolledCourses.map(course => (
                    <CourseCard key={course.id} course={course} />
                  ))}
                </div>
              ) : (
                <div className="bg-card-bg rounded-lg border border-border-color p-12 text-center">
                  <BookOpen className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                  <p className="text-gray-400 text-lg mb-6">No courses in progress</p>
                  <Link to="/courses">
                    <Button variant="primary">Browse Courses</Button>
                  </Link>
                </div>
              )}
            </div>

            {/* Recommended Courses */}
            <div className="mt-12">
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-white mb-2">Recommended for You</h2>
                <p className="text-gray-400">Based on your learning interests</p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {courses.slice(0, 3).map(course => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
