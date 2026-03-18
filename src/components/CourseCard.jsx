import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Users, Clock } from 'lucide-react';

export default function CourseCard({ course }) {
  return (
    <Link to={`/course/${course.id}`}>
      <div className="bg-card-bg rounded-lg overflow-hidden hover:shadow-lg transition transform hover:scale-105">
        {/* Thumbnail */}
        <div className="relative h-40 overflow-hidden bg-gray-700">
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-3 right-3 bg-accent px-3 py-1 rounded-full text-xs font-bold text-black">
            {course.level}
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-bold text-lg text-white mb-2 line-clamp-2">
            {course.title}
          </h3>
          
          <p className="text-sm text-gray-400 mb-3 line-clamp-2">
            {course.description}
          </p>

          {/* Meta Info */}
          <div className="space-y-2 mb-4 text-sm text-gray-300">
            <div className="flex items-center space-x-1">
              <span className="font-semibold">By:</span>
              <span>{course.instructor}</span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4 text-accent" />
                <span>{course.duration}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Users className="w-4 h-4 text-accent" />
                <span>{course.enrolledCount} enrolled</span>
              </div>
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-1">
              <div className="flex text-accent">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    fill={i < Math.round(course.rating) ? 'currentColor' : 'none'}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-400">
                {course.rating > 0 ? course.rating.toFixed(1) : 'No'} ({course.reviewCount})
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
