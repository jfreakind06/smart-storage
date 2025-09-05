'use client';

import AdminLayout from '@/components/Layout/AdminLayout';
import { 
  TrendingUp, 
  Users, 
  Package, 
  DollarSign,
  Calendar,
  Download
} from 'lucide-react';

export default function AnalyticsPage() {
  const kpiData = [
    { 
      title: 'Revenue This Month', 
      value: 'AED 45,600', 
      change: '+22%', 
      changeType: 'positive',
      icon: DollarSign,
      description: 'vs last month'
    },
    { 
      title: 'New Customers', 
      value: '28', 
      change: '+15%', 
      changeType: 'positive',
      icon: Users,
      description: 'this week'
    },
    { 
      title: 'Boxes Processed', 
      value: '324', 
      change: '+8%', 
      changeType: 'positive',
      icon: Package,
      description: 'this month'
    },
    { 
      title: 'Average Order Value', 
      value: 'AED 280', 
      change: '+5%', 
      changeType: 'positive',
      icon: TrendingUp,
      description: 'last 30 days'
    },
  ];

  const revenueData = [
    { month: 'Jul', revenue: 28000, boxes: 180 },
    { month: 'Aug', revenue: 35000, boxes: 220 },
    { month: 'Sep', revenue: 42000, boxes: 280 },
    { month: 'Oct', revenue: 38000, boxes: 250 },
    { month: 'Nov', revenue: 41000, boxes: 290 },
    { month: 'Dec', revenue: 45600, boxes: 324 },
  ];

  const topCustomers = [
    { name: 'Ahmad Al Rashid', boxes: 8, revenue: 2240, email: 'ahmad@example.com' },
    { name: 'Sara Mohammed', boxes: 6, revenue: 1680, email: 'sara@example.com' },
    { name: 'Omar Hassan', boxes: 5, revenue: 1400, email: 'omar@example.com' },
    { name: 'Fatima Ali', boxes: 4, revenue: 1120, email: 'fatima@example.com' },
  ];

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Analytics & Reports</h1>
            <p className="text-gray-600">Track business performance and key metrics</p>
          </div>
          <div className="flex gap-2 mt-4 sm:mt-0">
            <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors flex items-center">
              <Calendar size={16} className="mr-2" />
              Last 30 Days
            </button>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center">
              <Download size={16} className="mr-2" />
              Export
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {kpiData.map((kpi, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <kpi.icon className="w-6 h-6 text-blue-600" />
                </div>
                <span className={`text-sm font-semibold px-2 py-1 rounded-full ${
                  kpi.changeType === 'positive' 
                    ? 'text-green-700 bg-green-100' 
                    : 'text-red-700 bg-red-100'
                }`}>
                  {kpi.change}
                </span>
              </div>
              <h3 className="text-sm font-medium text-gray-600 mb-1">{kpi.title}</h3>
              <p className="text-2xl font-bold text-gray-900 mb-1">{kpi.value}</p>
              <p className="text-xs text-gray-500">{kpi.description}</p>
            </div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Revenue Chart */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Revenue Trend</h3>
            <div className="space-y-4">
              {revenueData.map((data, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-12 text-sm font-medium text-gray-600">{data.month}</div>
                    <div className="flex-1 mx-4">
                      <div className="bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{width: `${(data.revenue / 50000) * 100}%`}}
                        ></div>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-gray-900">
                      AED {data.revenue.toLocaleString()}
                    </div>
                    <div className="text-xs text-gray-500">{data.boxes} boxes</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Customers */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Top Customers</h3>
            <div className="space-y-4">
              {topCustomers.map((customer, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                      <span className="text-sm font-semibold text-blue-700">
                        {customer.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{customer.name}</div>
                      <div className="text-sm text-gray-500">{customer.email}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-gray-900">
                      AED {customer.revenue.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-500">{customer.boxes} boxes</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Performance Metrics</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">95%</div>
              <div className="text-sm font-medium text-gray-700">Customer Satisfaction</div>
              <div className="text-xs text-gray-500">Based on 156 reviews</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">2.3</div>
              <div className="text-sm font-medium text-gray-700">Avg. Delivery Time</div>
              <div className="text-xs text-gray-500">Days from pickup to storage</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">99.1%</div>
              <div className="text-sm font-medium text-gray-700">Uptime</div>
              <div className="text-xs text-gray-500">System availability</div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}