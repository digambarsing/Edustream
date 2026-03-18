import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCourse } from '../context/CourseContext';
import { ArrowRight, Globe, Users, BookOpen, PlayCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import CourseCard from '../components/CourseCard';

export default function Home() {
  const { user } = useAuth();
  const { courses } = useCourse();
  const featuredCourses = courses.slice(0, 3);

  return (
    <div className="min-h-screen bg-dark-bg relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary opacity-20 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent opacity-20 blur-3xl"></div>

      {/* HERO SECTION */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          {/* LEFT CONTENT */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="z-10"
          >
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
              Learn Languages Through <span className="text-primary">Video</span>
            </h1>

            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Master new languages with engaging video content. Upload, share, 
              and learn with subtitles in multiple languages — all in one place.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/courses">
                <Button size="lg" className="group hover:scale-105 transition duration-300 shadow-lg">
                  Explore Courses
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition" size={20} />
                </Button>
              </Link>

              {!user && (
                <Link to="/signup">
                  <Button variant="outline" size="lg" className="hover:scale-105 transition duration-300">
                    Get Started Free
                  </Button>
                </Link>
              )}
            </div>
          </motion.div>

          {/* RIGHT CARD */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative flex justify-center"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 shadow-2xl hover:scale-105 transition duration-300 w-[400px] text-center">
              
              <PlayCircle className="w-16 h-16 text-primary mx-auto mb-4" />

              <h3 className="text-xl font-bold text-white mb-2">
                Watch & Learn
              </h3>

              <p className="text-gray-300 text-sm">
                Stream courses in your preferred language with auto-generated subtitles
              </p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card-bg border-y border-border-color">
        <div className="max-w-7xl mx-auto">
          
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            Why Choose <span className="text-primary">EduStream</span>?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            {[{
              icon: <Globe className="w-12 h-12 text-primary mb-4" />,
              title: "Multi-Language Support",
              desc: "Watch content in English, Spanish, French, Chinese, and Hindi with AI-powered translation."
            },{
              icon: <Users className="w-12 h-12 text-primary mb-4" />,
              title: "Community Driven",
              desc: "Learn from expert instructors and connect with thousands of learners worldwide."
            },{
              icon: <BookOpen className="w-12 h-12 text-primary mb-4" />,
              title: "Track Progress",
              desc: "Monitor your learning journey with detailed progress tracking and certificates."
            }].map((item, i) => (
              <div key={i} className="bg-dark-bg rounded-xl p-6 border border-border-color hover:border-primary hover:-translate-y-2 hover:shadow-xl transition duration-300">
                {item.icon}
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* FEATURED COURSES */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">

          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">Featured Courses</h2>
              <p className="text-gray-400">Discover our most popular learning paths</p>
            </div>

            <Link to="/courses" className="text-primary hover:text-accent transition flex items-center space-x-2">
              <span>View All</span>
              <ArrowRight size={20} />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredCourses.map(course => (
              <div key={course.id} className="hover:scale-105 hover:shadow-2xl transition duration-300">
                <CourseCard course={course} />
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card-bg border-t border-border-color">
        <div className="max-w-4xl mx-auto text-center">

          <h2 className="text-3xl font-bold text-white mb-6">
            {user ? "Ready to Create Your Course?" : "Ready to Start Learning?"}
          </h2>

          <p className="text-xl text-gray-300 mb-8">
            {user
              ? "Share your knowledge and inspire learners around the world."
              : "Join thousands of learners and start your language journey today."}
          </p>

          <Link to={user ? "/create-course" : "/signup"}>
            <Button size="lg" variant="accent" className="hover:scale-105 transition duration-300 shadow-lg">
              {user ? "Create Course" : "Sign Up Now"}
            </Button>
          </Link>

        </div>
      </section>

    </div>
  );
}