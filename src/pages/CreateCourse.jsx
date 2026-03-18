import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCourse } from '../context/CourseContext';
import { Upload, Link as LinkIcon, AlertCircle, CheckCircle } from 'lucide-react';
import Button from '../components/Button';

export default function CreateCourse() {
  const { user } = useAuth();
  const { addCourse } = useCourse();
  const navigate = useNavigate();
  const [videoType, setVideoType] = useState('link');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Languages',
    level: 'Beginner',
    language: 'English',
    languages: ['English', 'Spanish'],
    duration: '45 min',
    videoUrl: '',
    thumbnail: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=400&h=300&fit=crop',
  });

  if (!user) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-white mb-2">Access Denied</h1>
          <p className="text-gray-400 mb-6">Please log in to create a course.</p>
          <Button onClick={() => navigate('/login')}>Login</Button>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLanguageToggle = (lang) => {
    setFormData(prev => ({
      ...prev,
      languages: prev.languages.includes(lang)
        ? prev.languages.filter(l => l !== lang)
        : [...prev.languages, lang],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (!formData.title.trim()) {
        setError('Please enter a course title');
        setLoading(false);
        return;
      }

      if (!formData.description.trim()) {
        setError('Please enter a course description');
        setLoading(false);
        return;
      }

      if (!formData.videoUrl.trim()) {
        setError('Please provide a video URL');
        setLoading(false);
        return;
      }

      if (formData.languages.length === 0) {
        setError('Please select at least one language');
        setLoading(false);
        return;
      }

      const newCourse = {
        ...formData,
        videoType,
        instructor: user.name,
        instructorId: user.id,
        thumbnail: formData.thumbnail || 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=400&h=300&fit=crop',
      };

      addCourse(newCourse);
      setSuccess(true);

      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    } catch (err) {
      setError(err.message || 'Failed to create course. Please try again.');
      setLoading(false);
    }
  };

  const allLanguages = ['English', 'Spanish', 'French', 'Chinese', 'Hindi'];

  return (
    <div className="min-h-screen bg-dark-bg">
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">Create New Course</h1>
            <p className="text-gray-400">Share your knowledge with learners worldwide</p>
          </div>

          {/* Success Message */}
          {success && (
            <div className="mb-6 p-4 bg-green-900 bg-opacity-20 border border-green-500 rounded-lg flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-green-400 text-sm font-semibold">Course created successfully!</p>
                <p className="text-green-400 text-sm">Redirecting to dashboard...</p>
              </div>
            </div>
          )}

          {/* Error Alert */}
          {error && (
            <div className="mb-6 p-4 bg-red-900 bg-opacity-20 border border-red-500 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-card-bg rounded-lg border border-border-color p-8 space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">
                Course Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Master Spanish in 30 Days"
                className="w-full px-4 py-2.5 bg-dark-bg border border-border-color rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary transition"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">
                Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe what students will learn in this course..."
                rows={5}
                className="w-full px-4 py-2.5 bg-dark-bg border border-border-color rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary transition"
              />
            </div>

            {/* Video Type Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-3">
                Video Source *
              </label>
              <div className="grid md:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setVideoType('link')}
                  className={`p-4 rounded-lg border-2 transition flex items-center gap-3 ${
                    videoType === 'link'
                      ? 'border-primary bg-primary bg-opacity-10'
                      : 'border-border-color bg-dark-bg hover:border-primary'
                  }`}
                >
                  <LinkIcon className="w-5 h-5" />
                  <div className="text-left">
                    <p className="font-semibold text-white">Video Link</p>
                    <p className="text-xs text-gray-400">YouTube, Vimeo, etc.</p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setVideoType('upload')}
                  className={`p-4 rounded-lg border-2 transition flex items-center gap-3 ${
                    videoType === 'upload'
                      ? 'border-primary bg-primary bg-opacity-10'
                      : 'border-border-color bg-dark-bg hover:border-primary'
                  }`}
                >
                  <Upload className="w-5 h-5" />
                  <div className="text-left">
                    <p className="font-semibold text-white">Upload Video</p>
                    <p className="text-xs text-gray-400">MP4, WebM, etc.</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Video URL */}
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">
                Video URL *
              </label>
              <input
                type="text"
                name="videoUrl"
                value={formData.videoUrl}
                onChange={handleChange}
                placeholder={videoType === 'link' ? 'https://youtube.com/embed/...' : 'Video file URL...'}
                className="w-full px-4 py-2.5 bg-dark-bg border border-border-color rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary transition"
              />
              <p className="text-xs text-gray-500 mt-2">
                {videoType === 'link'
                  ? 'For YouTube: right-click video → "Copy embed code" and paste the src URL'
                  : 'Provide a direct URL to your video file'}
              </p>
            </div>

            {/* Grid Row */}
            <div className="grid md:grid-cols-2 gap-4">
              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">
                  Category *
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 bg-dark-bg border border-border-color rounded-lg text-white focus:outline-none focus:border-primary transition"
                >
                  <option>Languages</option>
                  <option>Technology</option>
                  <option>Business</option>
                  <option>Lifestyle</option>
                  <option>Other</option>
                </select>
              </div>

              {/* Level */}
              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">
                  Level *
                </label>
                <select
                  name="level"
                  value={formData.level}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 bg-dark-bg border border-border-color rounded-lg text-white focus:outline-none focus:border-primary transition"
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>
            </div>

            {/* Duration */}
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">
                Duration *
              </label>
              <input
                type="text"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                placeholder="e.g., 45 min, 1 hour 30 min"
                className="w-full px-4 py-2.5 bg-dark-bg border border-border-color rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary transition"
              />
            </div>

            {/* Primary Language */}
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">
                Primary Language *
              </label>
              <select
                name="language"
                value={formData.language}
                onChange={handleChange}
                className="w-full px-4 py-2.5 bg-dark-bg border border-border-color rounded-lg text-white focus:outline-none focus:border-primary transition"
              >
                {allLanguages.map(lang => (
                  <option key={lang}>{lang}</option>
                ))}
              </select>
            </div>

            {/* Available Languages */}
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-3">
                Available Languages (with subtitles) *
              </label>
              <div className="grid md:grid-cols-3 gap-3">
                {allLanguages.map(lang => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => handleLanguageToggle(lang)}
                    className={`p-3 rounded-lg font-medium transition text-sm ${
                      formData.languages.includes(lang)
                        ? 'bg-primary text-white'
                        : 'bg-dark-bg text-gray-300 border border-border-color hover:border-primary'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Select languages you want AI subtitles for
              </p>
            </div>

            {/* Divider */}
            <div className="border-t border-border-color my-6"></div>

            {/* Form Actions */}
            <div className="flex gap-4">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={loading}
                className="flex-1"
              >
                {loading ? 'Creating Course...' : 'Create Course'}
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="lg"
                onClick={() => navigate('/courses')}
                disabled={loading}
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
