'use client';

import { useAuth } from '@/contexts/AuthContext';
import MobileLayout from '@/components/Layout/MobileLayout';
import BottomNavigation from '@/components/Navigation/BottomNavigation';
import { Package, FileText, Plus, Clock } from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();

  const stats = [
    { number: '3', label: 'Active Boxes', color: 'bg-blue-100 text-blue-600' },
    { number: '12', label: 'Total Orders', color: 'bg-green-100 text-green-600' },
  ];

  const quickActions = [
    { icon: Plus, label: '📦 New Storage Request', href: '/boxes/new' },
    { icon: FileText, label: '📋 Track My Boxes', href: '/boxes' },
  ];

  const recentActivity = [
    { text: 'Box #1234 delivered', time: '2 hours ago' },
    { text: 'New box stored', time: '1 day ago' },
  ];

  return (
    <MobileLayout>
      <div className="p-6 pb-24">
        {/* Header */}
        <div className="mb-8 pt-12">
          <p className="text-gray-600 text-lg">Good morning!</p>
          <h1 className="text-2xl font-bold text-gray-900">
            {user?.name || 'John Doe'}
          </h1>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100"
            >
              <div className={`text-3xl font-bold mb-2 ${stat.color.split(' ')[1]}`}>
                {stat.number}
              </div>
              <div className="text-gray-600 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            {quickActions.map((action, index) => (
              <button
                key={index}
                className="w-full bg-white rounded-xl p-4 text-left shadow-sm border border-gray-100 hover:bg-gray-50 transition-colors"
              >
                <span className="text-gray-700 font-medium">{action.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {recentActivity.map((activity, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-4 flex justify-between items-center shadow-sm border border-gray-100"
              >
                <span className="text-gray-700">{activity.text}</span>
                <span className="text-gray-500 text-sm">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <BottomNavigation />
    </MobileLayout>
  );
}