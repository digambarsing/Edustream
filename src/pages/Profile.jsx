import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Mail, UserCheck, LogOut, AlertCircle } from 'lucide-react';
import Button from '../components/Button';

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  if (!user) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-white mb-2">Access Denied</h1>
          <p className="text-gray-400 mb-6">Please log in to view your profile.</p>
          <Button onClick={() => navigate('/login')}>Login</Button>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Header */}
      <section className="bg-card-bg border-b border-border-color py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-2">My Profile</h1>
          <p className="text-gray-400">Manage your account settings and preferences</p>
        </div>
      </section>

      {/* Profile Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card-bg rounded-lg border border-border-color p-8">
            {/* Profile Header */}
            <div className="flex items-center gap-6 mb-8 pb-8 border-b border-border-color">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                <User className="w-10 h-10 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-white">{user.name}</h2>
                <p className="text-gray-400 capitalize mt-1">
                  {user.userType === 'instructor' ? 'Course Instructor' : 'Learner'}
                </p>
              </div>
            </div>

            {/* Profile Info */}
            <div className="space-y-6 mb-8">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                <div className="p-4 bg-dark-bg rounded-lg border border-border-color flex items-center gap-3">
                  <User className="w-5 h-5 text-gray-500" />
                  <span className="text-white font-medium">{user.name}</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                <div className="p-4 bg-dark-bg rounded-lg border border-border-color flex items-center gap-3">
                  <Mail className="w-5 h-5 text-gray-500" />
                  <span className="text-white font-medium">{user.email}</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Account Type</label>
                <div className="p-4 bg-dark-bg rounded-lg border border-border-color flex items-center gap-3">
                  <UserCheck className="w-5 h-5 text-gray-500" />
                  <span className="text-white font-medium capitalize">
                    {user.userType === 'instructor' ? 'Instructor Account' : 'Learner Account'}
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Member Since</label>
                <div className="p-4 bg-dark-bg rounded-lg border border-border-color">
                  <span className="text-white font-medium">
                    {new Date(user.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </span>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-border-color my-8"></div>

            {/* Additional Info */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-white mb-4">Account Information</h3>
              <div className="bg-blue-900 bg-opacity-20 border border-blue-500 rounded-lg p-4">
                <p className="text-blue-400 text-sm">
                  <span className="font-semibold">Note:</span> To change your name, email, or password, please contact support.
                </p>
              </div>
            </div>

            {/* Preferences */}
            {user.userType === 'instructor' && (
              <div className="mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Instructor Settings</h3>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-3 bg-dark-bg rounded-lg cursor-pointer hover:bg-gray-800 transition">
                    <input type="checkbox" defaultChecked className="w-4 h-4" />
                    <span className="text-gray-300">Allow student reviews</span>
                  </label>
                  <label className="flex items-center gap-3 p-3 bg-dark-bg rounded-lg cursor-pointer hover:bg-gray-800 transition">
                    <input type="checkbox" defaultChecked className="w-4 h-4" />
                    <span className="text-gray-300">Allow comments</span>
                  </label>
                  <label className="flex items-center gap-3 p-3 bg-dark-bg rounded-lg cursor-pointer hover:bg-gray-800 transition">
                    <input type="checkbox" defaultChecked className="w-4 h-4" />
                    <span className="text-gray-300">Receive enrollment notifications</span>
                  </label>
                </div>
              </div>
            )}

            {/* Danger Zone */}
            <div className="border-t border-border-color pt-8">
              <h3 className="text-xl font-bold text-white mb-4">Danger Zone</h3>
              <div className="bg-red-900 bg-opacity-10 border border-red-500 rounded-lg p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-bold text-white mb-1">Logout</h4>
                    <p className="text-gray-400 text-sm">Sign out from your account</p>
                  </div>
                  <Button
                    variant="danger"
                    onClick={() => setShowLogoutConfirm(true)}
                    className="flex items-center gap-2"
                  >
                    <LogOut size={18} />
                    Logout
                  </Button>
                </div>
              </div>

              {/* Logout Confirmation */}
              {showLogoutConfirm && (
                <div className="mt-6 bg-red-900 bg-opacity-20 border border-red-500 rounded-lg p-6">
                  <p className="text-red-400 font-semibold mb-4">Are you sure you want to logout?</p>
                  <div className="flex gap-3">
                    <Button
                      variant="danger"
                      onClick={handleLogout}
                    >
                      Yes, Logout
                    </Button>
                    <Button
                      variant="secondary"
                      onClick={() => setShowLogoutConfirm(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
