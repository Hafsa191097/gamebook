import React from 'react';
import { User, Bell, Shield, Database, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Settings: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const settingsSections = [
    {
      title: 'Profile Settings',
      icon: User,
      items: [
        { label: 'Edit Profile', description: 'Update your personal information' },
        { label: 'Change Password', description: 'Update your password' },
      ],
    },
    {
      title: 'Notifications',
      icon: Bell,
      items: [
        { label: 'Email Notifications', description: 'Receive email updates', toggle: true },
        { label: 'Push Notifications', description: 'Browser push notifications', toggle: true },
      ],
    },
    {
      title: 'Security',
      icon: Shield,
      items: [
        { label: 'Two-Factor Authentication', description: 'Add an extra layer of security' },
        { label: 'Active Sessions', description: 'Manage your active sessions' },
      ],
    },
    {
      title: 'Data & Storage',
      icon: Database,
      items: [
        { label: 'Storage Usage', description: '2.4 GB of 10 GB used' },
        { label: 'Export Data', description: 'Download all your data' },
      ],
    },
  ];

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-8 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Settings</h1>
          <p className="text-dark-textMuted text-lg">Manage your account and preferences</p>
        </div>

        {/* User Info Card */}
        <div className="bg-dark-card border border-dark-border rounded-2xl p-6 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-primary to-purple-light flex items-center justify-center text-2xl font-bold text-white">
              {user?.name.charAt(0) || 'U'}
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white">{user?.name || 'User'}</h3>
              <p className="text-dark-textMuted">{user?.email}</p>
            </div>
            <div className="px-4 py-2 bg-purple-primary/20 text-purple-light rounded-lg border border-purple-primary/30 font-semibold">
              {user?.role || 'User'}
            </div>
          </div>
        </div>

        {/* Settings Sections */}
        <div className="space-y-6">
          {settingsSections.map((section, index) => (
            <div key={index} className="bg-dark-card border border-dark-border rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <section.icon className="w-6 h-6 text-purple-light" />
                <h2 className="text-xl font-bold text-white">{section.title}</h2>
              </div>
              <div className="space-y-3">
                {section.items.map((item, itemIndex) => (
                  <div
                    key={itemIndex}
                    className="flex items-center justify-between py-3 border-b border-dark-border last:border-b-0"
                  >
                    <div>
                      <h4 className="text-white font-medium">{item.label}</h4>
                      <p className="text-dark-textMuted text-sm">{item.description}</p>
                    </div>
                    {item.toggle ? (
                      <button className="w-12 h-6 bg-purple-primary rounded-full relative transition-colors">
                        <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5 transition-transform" />
                      </button>
                    ) : (
                      <button className="text-purple-light hover:text-purple-primary transition-colors">
                        Manage
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full mt-6 py-4 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-2xl font-semibold transition-all duration-200 flex items-center justify-center gap-2 border border-red-500/30"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Settings;
