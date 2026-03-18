import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Zap, Shield, TrendingUp } from 'lucide-react';
import Button from '../components/Button';

export default function About() {
  const features = [
    {
      icon: <CheckCircle className="w-8 h-8 text-primary" />,
      title: "Easy Video Upload",
      description: "Upload your videos directly or share via links from YouTube, Vimeo, and other platforms."
    },
    {
      icon: <Zap className="w-8 h-8 text-primary" />,
      title: "AI-Powered Translation",
      description: "Automatic subtitle generation and translation in English, Spanish, French, Chinese, and Hindi."
    },
    {
      icon: <Shield className="w-8 h-8 text-primary" />,
      title: "Secure & Reliable",
      description: "Your content and user data are protected with industry-standard security measures."
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-primary" />,
      title: "Analytics & Insights",
      description: "Track course performance, student engagement, and learning outcomes in real-time."
    }
  ];

  const stats = [
    { number: "50K+", label: "Active Learners" },
    { number: "1000+", label: "Courses Available" },
    { number: "5", label: "Languages Supported" },
    { number: "95%", label: "Satisfaction Rate" }
  ];

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            About <span className="text-primary">EduStream</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            EduStream is a modern video-based learning platform designed to break down language barriers and make education accessible to everyone, everywhere.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card-bg border-y border-border-color">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Our Mission</h2>
              <p className="text-gray-300 text-lg mb-4 leading-relaxed">
                We believe that education should be accessible to everyone, regardless of language or location. Our mission is to create a platform where educators can share knowledge and learners can access quality content in their preferred language.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                By combining video-based learning with AI-powered translation, we're making it easier than ever to learn languages and acquire new skills.
              </p>
            </div>
            <div className="bg-gradient-to-br from-primary to-accent rounded-lg p-8 text-black">
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-lg font-semibold">
                To be the world's leading platform for accessible, multi-language video education.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">By The Numbers</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="bg-card-bg rounded-lg p-6 text-center border border-border-color hover:border-primary transition">
                <div className="text-4xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-gray-300 text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card-bg border-y border-border-color">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Upload Content</h3>
              <p className="text-gray-300">
                Create courses and upload videos directly or provide links to your preferred video hosting platform.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-bold text-white mb-3">AI Translation</h3>
              <p className="text-gray-300">
                Our AI system automatically generates subtitles and translations in multiple languages.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Share & Earn</h3>
              <p className="text-gray-300">
                Publish your courses, reach global audiences, and track your learners' progress.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Key Features</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex-shrink-0">{feature.icon}</div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card-bg border-t border-border-color">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Join Our Learning Community
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Start learning or teaching today and be part of the global education revolution.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/courses">
              <Button size="lg">Explore Courses</Button>
            </Link>
            <Link to="/signup">
              <Button size="lg" variant="outline">Join Now</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
