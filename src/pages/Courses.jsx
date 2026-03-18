import React, { useState, useMemo } from 'react';
import { useCourse } from '../context/CourseContext';
import { Search, Filter } from 'lucide-react';
import CourseCard from '../components/CourseCard';

export default function Courses() {
  const { courses } = useCourse();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [selectedLanguage, setSelectedLanguage] = useState('All');

  const categories = ['All', ...new Set(courses.map(c => c.category))];
  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];
  const languages = ['All', 'English', 'Spanish', 'French', 'Chinese', 'Hindi'];

  const filteredCourses = useMemo(() => {
    return courses.filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           course.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
      const matchesLevel = selectedLevel === 'All' || course.level === selectedLevel;
      const matchesLanguage = selectedLanguage === 'All' || course.language === selectedLanguage;

      return matchesSearch && matchesCategory && matchesLevel && matchesLanguage;
    });
  }, [courses, searchTerm, selectedCategory, selectedLevel, selectedLanguage]);

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Header */}
      <section className="bg-card-bg border-b border-border-color py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-3">Discover Courses</h1>
          <p className="text-gray-400 text-lg">
            Browse {courses.length} courses and start learning today
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <div className="lg:col-span-1">
            <div className="bg-card-bg rounded-lg border border-border-color p-6 sticky top-24">
              <div className="flex items-center space-x-2 mb-6">
                <Filter size={20} className="text-primary" />
                <h2 className="text-xl font-bold text-white">Filters</h2>
              </div>

              {/* Search */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-3">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-500" />
                  <input
                    type="text"
                    placeholder="Search courses..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-dark-bg border border-border-color rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary transition text-sm"
                  />
                </div>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-3">Category</label>
                <div className="space-y-2">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition ${
                        selectedCategory === cat
                          ? 'bg-primary text-white'
                          : 'bg-dark-bg text-gray-300 hover:bg-gray-700 border border-border-color'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Level Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-3">Level</label>
                <div className="space-y-2">
                  {levels.map(level => (
                    <button
                      key={level}
                      onClick={() => setSelectedLevel(level)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition ${
                        selectedLevel === level
                          ? 'bg-primary text-white'
                          : 'bg-dark-bg text-gray-300 hover:bg-gray-700 border border-border-color'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* Language Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-3">Language</label>
                <div className="space-y-2">
                  {languages.map(lang => (
                    <button
                      key={lang}
                      onClick={() => setSelectedLanguage(lang)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition ${
                        selectedLanguage === lang
                          ? 'bg-primary text-white'
                          : 'bg-dark-bg text-gray-300 hover:bg-gray-700 border border-border-color'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reset Filters */}
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                  setSelectedLevel('All');
                  setSelectedLanguage('All');
                }}
                className="w-full px-4 py-2 bg-dark-bg border border-border-color text-gray-300 rounded-lg hover:text-white transition font-medium text-sm"
              >
                Reset Filters
              </button>
            </div>
          </div>

          {/* Courses Grid */}
          <div className="lg:col-span-3">
            {filteredCourses.length > 0 ? (
              <>
                <div className="mb-6">
                  <p className="text-gray-400">
                    Showing <span className="text-primary font-semibold">{filteredCourses.length}</span> courses
                  </p>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                  {filteredCourses.map(course => (
                    <CourseCard key={course.id} course={course} />
                  ))}
                </div>
              </>
            ) : (
              <div className="bg-card-bg rounded-lg border border-border-color p-12 text-center">
                <p className="text-gray-400 text-lg mb-4">No courses found matching your filters</p>
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('All');
                    setSelectedLevel('All');
                    setSelectedLanguage('All');
                  }}
                  className="text-primary hover:text-accent transition font-semibold"
                >
                  Clear filters and try again
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
