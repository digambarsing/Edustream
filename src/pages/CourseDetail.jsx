import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCourse } from '../context/CourseContext';
import { useAuth } from '../context/AuthContext';
import { Star, Users, Clock, Globe, Send, AlertCircle, Edit2, Trash2 } from 'lucide-react';
import Button from '../components/Button';

export default function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { courses, addReview, updateProgress, getProgress, deleteCourse } = useCourse();
  const { user } = useAuth();
  const course = courses.find(c => c.id === id);
  const [selectedLanguage, setSelectedLanguage] = useState(course?.language || 'English');
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [error, setError] = useState('');

  if (!course) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-white mb-2">Course Not Found</h1>
          <p className="text-gray-400 mb-6">The course you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/courses')}>Back to Courses</Button>
        </div>
      </div>
    );
  }

  const handleAddReview = (e) => {
    e.preventDefault();
    setError('');

    if (!user) {
      setError('Please log in to leave a review');
      return;
    }

    if (!reviewText.trim()) {
      setError('Please write a review');
      return;
    }

    addReview(course.id, {
      userId: user.id,
      userName: user.name,
      rating: reviewRating,
      comment: reviewText,
    });

    setReviewText('');
    setReviewRating(5);
    setShowReviewForm(false);
  };

  const handleMarkComplete = () => {
    if (!user) {
      navigate('/login');
      return;
    }

    updateProgress(user.id, course.id, {
      watched: 100,
      completed: true,
    });

    navigate('/dashboard');
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      deleteCourse(course.id);
      navigate('/courses');
    }
  };

  const isInstructor = user?.id === course.instructorId || user?.userType === 'instructor';
  const progress = user ? getProgress(user.id, course.id) : null;

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Video Section */}
      <section className="bg-black py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="aspect-video bg-card-bg rounded-lg overflow-hidden border border-border-color mb-6">
            {course.videoType === 'link' ? (
              <iframe
                className="w-full h-full"
                src={course.videoUrl}
                title={course.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            ) : (
              <video
                className="w-full h-full"
                controls
                poster={course.thumbnail}
              >
                <source src={course.videoUrl} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            )}
          </div>

          {/* Language Selector */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-primary" />
              <span className="text-gray-300 font-medium">Watch in:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {course.languages.map(lang => (
                <button
                  key={lang}
                  onClick={() => setSelectedLanguage(lang)}
                  className={`px-4 py-2 rounded-lg font-medium transition ${
                    selectedLanguage === lang
                      ? 'bg-primary text-white'
                      : 'bg-card-bg text-gray-300 border border-border-color hover:border-primary'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          <p className="text-sm text-gray-500">
            Subtitles and audio are available in {course.languages.join(', ')}
          </p>
        </div>
      </section>

      {/* Course Content */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-4xl font-bold text-white mb-3">{course.title}</h1>
                  <p className="text-gray-400 text-lg">{course.description}</p>
                </div>
                {isInstructor && (
                  <div className="flex gap-2">
                    <button className="p-2 bg-card-bg hover:bg-gray-700 rounded-lg text-gray-300 transition">
                      <Edit2 size={20} />
                    </button>
                    <button
                      onClick={handleDelete}
                      className="p-2 bg-red-600 hover:bg-red-700 rounded-lg text-white transition"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                )}
              </div>

              {/* Meta Info */}
              <div className="flex flex-wrap gap-6 text-sm">
                <div className="flex items-center space-x-2">
                  <span className="text-gray-400">By</span>
                  <span className="font-semibold text-white">{course.instructor}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-accent" />
                  <span className="text-gray-300">{course.duration}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4 text-accent" />
                  <span className="text-gray-300">{course.enrolledCount} enrolled</span>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-border-color my-8"></div>

            {/* Course Info Tabs */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">About This Course</h2>
              <div className="bg-card-bg rounded-lg border border-border-color p-6">
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <p className="text-gray-400 text-sm mb-2">Category</p>
                    <p className="text-white font-semibold">{course.category}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm mb-2">Level</p>
                    <p className="text-white font-semibold">{course.level}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm mb-2">Primary Language</p>
                    <p className="text-white font-semibold">{course.language}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm mb-2">Available Languages</p>
                    <p className="text-white font-semibold">{course.languages.join(', ')}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Reviews Section */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Reviews ({course.reviewCount})</h2>

              {/* Add Review Button */}
              {user && !showReviewForm && (
                <button
                  onClick={() => setShowReviewForm(true)}
                  className="mb-6 px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg transition"
                >
                  Write a Review
                </button>
              )}

              {/* Review Form */}
              {showReviewForm && (
                <form onSubmit={handleAddReview} className="mb-8 bg-card-bg rounded-lg border border-border-color p-6">
                  {error && (
                    <div className="mb-4 p-3 bg-red-900 bg-opacity-20 border border-red-500 rounded-lg text-red-400 text-sm">
                      {error}
                    </div>
                  )}

                  {!user && (
                    <div className="mb-4 p-3 bg-blue-900 bg-opacity-20 border border-blue-500 rounded-lg text-blue-400 text-sm">
                      Please log in to leave a review
                    </div>
                  )}

                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-300 mb-2">Rating</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map(num => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setReviewRating(num)}
                          className="transition"
                        >
                          <Star
                            size={28}
                            className={`${
                              num <= reviewRating
                                ? 'text-accent fill-accent'
                                : 'text-gray-500'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-300 mb-2">Your Review</label>
                    <textarea
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                      placeholder="Share your thoughts about this course..."
                      rows={4}
                      className="w-full px-4 py-2 bg-dark-bg border border-border-color rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary transition"
                    />
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg transition font-medium flex items-center gap-2"
                    >
                      <Send size={18} />
                      Post Review
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowReviewForm(false)}
                      className="px-4 py-2 bg-card-bg hover:bg-gray-700 text-gray-300 rounded-lg transition font-medium"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {/* Reviews List */}
              <div className="space-y-4">
                {course.reviews.length > 0 ? (
                  course.reviews.map(review => (
                    <div key={review.id} className="bg-card-bg rounded-lg border border-border-color p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-semibold text-white">{review.userName}</p>
                          <div className="flex text-accent gap-1 mt-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                size={14}
                                fill={i < review.rating ? 'currentColor' : 'none'}
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-xs text-gray-500">
                          {new Date(review.date).toLocaleDateString()}
                        </p>
                      </div>
                      <p className="text-gray-300 text-sm">{review.comment}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-400 text-center py-8">No reviews yet. Be the first to review!</p>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-card-bg rounded-lg border border-border-color p-6 sticky top-24">
              {/* Rating */}
              <div className="mb-6 pb-6 border-b border-border-color">
                <div className="flex items-center gap-3 mb-2">
                  <div className="text-3xl font-bold text-primary">
                    {course.rating > 0 ? course.rating.toFixed(1) : 'N/A'}
                  </div>
                  <div>
                    <div className="flex text-accent gap-1 mb-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          fill={i < Math.round(course.rating) ? 'currentColor' : 'none'}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-gray-400">({course.reviewCount} reviews)</p>
                  </div>
                </div>
              </div>

              {/* Progress Info */}
              {user && progress && (
                <div className="mb-6 pb-6 border-b border-border-color">
                  <p className="text-sm text-gray-400 mb-2">Your Progress</p>
                  <div className="w-full bg-gray-700 rounded-full h-2 mb-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all"
                      style={{ width: `${progress.watched}%` }}
                    ></div>
                  </div>
                  <p className="text-sm font-semibold text-white">
                    {progress.completed ? 'Completed' : `${Math.round(progress.watched)}% watched`}
                  </p>
                </div>
              )}

              {/* Action Button */}
              {user ? (
                <Button
                  onClick={handleMarkComplete}
                  variant={progress?.completed ? 'secondary' : 'primary'}
                  size="full"
                  className="mb-4"
                >
                  {progress?.completed ? 'Completed' : 'Mark as Complete'}
                </Button>
              ) : (
                <Button
                  onClick={() => navigate('/login')}
                  variant="primary"
                  size="full"
                  className="mb-4"
                >
                  Login to Enroll
                </Button>
              )}

              {/* Share Button */}
              <Button variant="secondary" size="full">
                Share Course
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
