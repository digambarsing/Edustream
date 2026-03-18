import React, { createContext, useState, useContext, useEffect } from 'react';

const CourseContext = createContext();

export const CourseProvider = ({ children }) => {
  const [courses, setCourses] = useState([]);
  const [userProgress, setUserProgress] = useState({});

  useEffect(() => {
    // Load initial courses
    const storedCourses = localStorage.getItem('courses');
    const storedProgress = localStorage.getItem('userProgress');
    
    if (storedCourses) {
      setCourses(JSON.parse(storedCourses));
    } else {
      // Initialize with sample courses
      const sampleCourses = [
        {
          id: '1',
          title: 'Learn Spanish Basics',
          description: 'Master fundamental Spanish vocabulary and grammar',
          instructor: 'María García',
          category: 'Languages',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          videoType: 'link', // 'upload' or 'link'
          thumbnail: 'https://images.unsplash.com/photo-1604307176192-082d6919d3e1?w=400&h=300&fit=crop',
          language: 'Spanish',
          languages: ['English', 'Spanish', 'French'],
          duration: '45 min',
          level: 'Beginner',
          reviews: [
            { id: '1', userId: '1', userName: 'John', rating: 5, comment: 'Great course!', date: '2024-01-15' }
          ],
          rating: 5,
          reviewCount: 1,
          enrolledCount: 234,
          createdAt: '2024-01-10',
        },
        {
          id: '2',
          title: 'French Conversation Skills',
          description: 'Improve your French speaking and listening skills',
          instructor: 'Pierre Dubois',
          category: 'Languages',
          videoUrl: 'https://www.youtube.com/embed/jNQXAC9IVRw',
          videoType: 'link',
          thumbnail: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=400&h=300&fit=crop',
          language: 'French',
          languages: ['English', 'French', 'Spanish'],
          duration: '52 min',
          level: 'Intermediate',
          reviews: [],
          rating: 4.5,
          reviewCount: 0,
          enrolledCount: 189,
          createdAt: '2024-01-12',
        },
        {
          id: '3',
          title: 'Mandarin Chinese for Beginners',
          description: 'Start your journey with Mandarin Chinese',
          instructor: 'Wei Zhang',
          category: 'Languages',
          videoUrl: 'https://www.youtube.com/embed/vQB0Z-0ldQI',
          videoType: 'link',
          thumbnail: 'https://images.unsplash.com/photo-1470229722913-7f419344ca51?w=400&h=300&fit=crop',
          language: 'Chinese',
          languages: ['English', 'Chinese', 'Hindi'],
          duration: '60 min',
          level: 'Beginner',
          reviews: [],
          rating: 0,
          reviewCount: 0,
          enrolledCount: 156,
          createdAt: '2024-01-13',
        }
      ];
      setCourses(sampleCourses);
      localStorage.setItem('courses', JSON.stringify(sampleCourses));
    }

    if (storedProgress) {
      setUserProgress(JSON.parse(storedProgress));
    }
  }, []);

  const addCourse = (course) => {
    const newCourse = {
      id: Date.now().toString(),
      ...course,
      reviews: [],
      rating: 0,
      reviewCount: 0,
      enrolledCount: 0,
      createdAt: new Date().toISOString(),
    };
    const updatedCourses = [...courses, newCourse];
    setCourses(updatedCourses);
    localStorage.setItem('courses', JSON.stringify(updatedCourses));
    return newCourse;
  };

  const updateCourse = (courseId, updates) => {
    const updatedCourses = courses.map(course =>
      course.id === courseId ? { ...course, ...updates } : course
    );
    setCourses(updatedCourses);
    localStorage.setItem('courses', JSON.stringify(updatedCourses));
  };

  const deleteCourse = (courseId) => {
    const updatedCourses = courses.filter(course => course.id !== courseId);
    setCourses(updatedCourses);
    localStorage.setItem('courses', JSON.stringify(updatedCourses));
  };

  const addReview = (courseId, review) => {
    const updatedCourses = courses.map(course => {
      if (course.id === courseId) {
        const newReviews = [...course.reviews, { id: Date.now().toString(), ...review, date: new Date().toISOString() }];
        const avgRating = newReviews.reduce((sum, r) => sum + r.rating, 0) / newReviews.length;
        return {
          ...course,
          reviews: newReviews,
          rating: avgRating,
          reviewCount: newReviews.length,
        };
      }
      return course;
    });
    setCourses(updatedCourses);
    localStorage.setItem('courses', JSON.stringify(updatedCourses));
  };

  const updateProgress = (userId, courseId, progress) => {
    const key = `${userId}-${courseId}`;
    const updated = { ...userProgress, [key]: progress };
    setUserProgress(updated);
    localStorage.setItem('userProgress', JSON.stringify(updated));
  };

  const getProgress = (userId, courseId) => {
    const key = `${userId}-${courseId}`;
    return userProgress[key] || { watched: 0, completed: false };
  };

  return (
    <CourseContext.Provider value={{
      courses,
      addCourse,
      updateCourse,
      deleteCourse,
      addReview,
      updateProgress,
      getProgress,
    }}>
      {children}
    </CourseContext.Provider>
  );
};

export const useCourse = () => {
  const context = useContext(CourseContext);
  if (!context) {
    throw new Error('useCourse must be used within CourseProvider');
  }
  return context;
};
