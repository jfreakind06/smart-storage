'use client';

import { useState } from 'react';
import { useDriver } from '@/contexts/DriverContext';
import DriverLayout from '@/components/Layout/DriverLayout';
import DriverNavigation from '@/components/Navigation/DriverNavigation';
import { 
  DollarSign, 
  TrendingUp, 
  Calendar, 
  Package,
  Clock,
  Star,
  ChevronRight,
  Download
} from 'lucide-react';

export default function EarningsPage() {
  const { driver, assignedOrders } = useDriver();
  const [selectedPeriod, setSelectedPeriod] = useState('today');

  const earningsData = {
    today: {
      total: 280,
      deliveries: 5,
      bonus: 50,
      hours: 6.5,
      rating: 4.8
    },
    week: {
      total: 1540,
      deliveries: 28,
      bonus: 200,
      hours: 42,
      rating: 4.7
    },
    month: {
      total: 6200,
      deliveries: 115,
      bonus: 800,
      hours: 180,
      rating: 4.8
    }
  };

  const recentPayments = [
    { date: '2024-01-15', amount: 280, orders: 5, type: 'daily' },
    { date: '2024-01-14', amount: 325, orders: 6, type: 'daily' },
    { date: '2024-01-13', amount: 210, orders: 4, type: 'daily' },
    { date: '2024-01-12', amount: 390, orders: 7, type: 'daily' },
    { date: '2024-01-11', amount: 355, orders: 6, type: 'daily' },
  ];

  const currentData = earningsData[selectedPeriod as keyof typeof earningsData];
  const avgPerDelivery = Math.round(currentData.total / currentData.deliveries);

  return (
    <DriverLayout>
      <div className="p-6 pb-24 text-white">
        {/* Header */}
        <div className="pt-12 mb-8">
          <h1 className="text-2xl font-bold text-white mb-2">Earnings</h1>
          <p className="text-gray-300">Track your performance and payments</p>
        </div>

        {/* Period Selector */}
        <div className="flex bg-gray-800 rounded-xl p-1 mb-8 border border-gray-700">
          {['today', 'week', 'month'].map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`flex-1 py-2 px-4 rounded-lg font-medium text-sm transition-colors ${
                selectedPeriod === period
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              {period.charAt(0).toUpperCase() + period.slice(1)}
            </button>
          ))}
        </div>

        {/* Earnings Overview */}
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white">
              {selectedPeriod === 'today' ? "Today's" : selectedPeriod === 'week' ? "This Week's" : "This Month's"} Earnings
            </h2>
            <DollarSign className="w-6 h-6 text-green-400" />
          </div>
          
          <div className="text-center mb-6">
            <div className="text-4xl font-bold text-green-400 mb-2">
              AED {currentData.total}
            </div>
            <div className="text-sm text-gray-300">
              From {currentData.deliveries} deliveries
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-xl font-bold text-white">AED {avgPerDelivery}</div>
              <div className="text-sm text-gray-400">Per Delivery</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-white">AED {currentData.bonus}</div>
              <div className="text-sm text-gray-400">Bonus</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-white">{currentData.hours}h</div>
              <div className="text-sm text-gray-400">Work Hours</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-white flex items-center justify-center">
                <Star className="w-4 h-4 text-yellow-400 mr-1" />
                {currentData.rating}
              </div>
              <div className="text-sm text-gray-400">Rating</div>
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 mb-8">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 text-green-400 mr-2" />
            Performance
          </h3>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-300">On-time delivery rate</span>
              <span className="text-green-400 font-semibold">98%</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{width: '98%'}}></div>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-300">Customer satisfaction</span>
              <span className="text-yellow-400 font-semibold">{currentData.rating}/5.0</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div className="bg-yellow-400 h-2 rounded-full" style={{width: `${(currentData.rating / 5) * 100}%`}}></div>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-300">Efficiency score</span>
              <span className="text-blue-400 font-semibold">92%</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div className="bg-blue-400 h-2 rounded-full" style={{width: '92%'}}></div>
            </div>
          </div>
        </div>

        {/* Recent Payments */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-white">Recent Payments</h3>
            <button className="text-blue-400 text-sm font-medium flex items-center">
              <Download className="w-4 h-4 mr-1" />
              Export
            </button>
          </div>
          
          <div className="space-y-3">
            {recentPayments.map((payment, index) => (
              <div key={index} className="bg-gray-800 rounded-xl p-4 border border-gray-700 flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center mr-4">
                    <DollarSign className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-white font-semibold">AED {payment.amount}</div>
                    <div className="text-gray-400 text-sm flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />
                      {new Date(payment.date).toLocaleDateString()}
                      <Package className="w-3 h-3 ml-3 mr-1" />
                      {payment.orders} orders
                    </div>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            ))}
          </div>
        </div>

        {/* Payment Schedule */}
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center">
            <Clock className="w-5 h-5 text-blue-400 mr-2" />
            Payment Schedule
          </h3>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-gray-700">
              <span className="text-gray-300">Payment frequency</span>
              <span className="text-white font-semibold">Daily</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-700">
              <span className="text-gray-300">Next payment</span>
              <span className="text-blue-400 font-semibold">Tomorrow 12:00 PM</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-300">Payment method</span>
              <span className="text-white font-semibold">Bank Transfer</span>
            </div>
          </div>
        </div>
      </div>

      <DriverNavigation />
    </DriverLayout>
  );
}