'use client';

import { useAuth } from '@/contexts/AuthContext';
import MobileLayout from '@/components/Layout/MobileLayout';
import BottomNavigation from '@/components/Navigation/BottomNavigation';
import { 
  FileText, 
  CreditCard, 
  MapPin, 
  Bell, 
  HelpCircle,
  LogOut,
  ChevronRight
} from 'lucide-react';

export default function ProfilePage() {
  const { user, logout } = useAuth();

  const menuItems = [
    { icon: FileText, label: 'Order History', href: '/orders' },
    { icon: CreditCard, label: 'Payment Methods', href: '/payment' },
    { icon: MapPin, label: 'Addresses', href: '/addresses' },
    { icon: Bell, label: 'Notifications', href: '/notifications' },
    { icon: HelpCircle, label: 'Help & Support', href: '/support' },
  ];

  const handleLogout = () => {
    if (confirm('Are you sure you want to logout?')) {
      logout();
    }
  };

  return (
    <MobileLayout>
      <div className="p-6 pb-24">
        {/* Header */}
        <div className="pt-12 mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Profile</h1>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl p-6 mb-6 text-center shadow-sm border border-gray-100">
          <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl font-bold text-white">
              {user?.name?.split(' ').map(n => n[0]).join('') || 'JD'}
            </span>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-1">
            {user?.name || 'John Doe'}
          </h2>
          <p className="text-gray-600 mb-1">
            {user?.email || 'john@example.com'}
          </p>
          <p className="text-gray-600">
            {user?.phone || '+971 50 123 4567'}
          </p>
        </div>

        {/* Menu Items */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 mb-6">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className={`w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors ${
                index === 0 ? 'rounded-t-2xl' : ''
              } ${index === menuItems.length - 1 ? 'rounded-b-2xl' : 'border-b border-gray-100'}`}
            >
              <div className="flex items-center">
                <item.icon size={20} className="text-gray-600 mr-3" />
                <span className="text-gray-700">{item.label}</span>
              </div>
              <ChevronRight size={16} className="text-gray-400" />
            </button>
          ))}
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full bg-red-600 text-white py-3 px-4 rounded-xl font-semibold flex items-center justify-center hover:bg-red-700 transition-colors"
        >
          <LogOut size={20} className="mr-2" />
          Logout
        </button>
      </div>

      <BottomNavigation />
    </MobileLayout>
  );
}