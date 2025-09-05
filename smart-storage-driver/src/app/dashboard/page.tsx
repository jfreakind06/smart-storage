'use client';

import { useDriver } from '@/contexts/DriverContext';
import DriverLayout from '@/components/Layout/DriverLayout';
import DriverNavigation from '@/components/Navigation/DriverNavigation';
import { 
  Package, 
  Clock, 
  MapPin, 
  CheckCircle, 
  AlertCircle,
  TrendingUp,
  Truck,
  Star
} from 'lucide-react';

export default function DriverDashboard() {
  const { driver, assignedOrders } = useDriver();

  const todayStats = {
    completed: 5,
    pending: 2,
    earnings: 280,
    rating: 4.8,
  };

  const urgentOrders = assignedOrders.filter(order => 
    order.priority === 'urgent' && order.status !== 'delivered'
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'assigned': return 'text-yellow-400 bg-yellow-900/30 border-yellow-600';
      case 'picked_up': return 'text-blue-400 bg-blue-900/30 border-blue-600';
      case 'in_transit': return 'text-purple-400 bg-purple-900/30 border-purple-600';
      case 'delivered': return 'text-green-400 bg-green-900/30 border-green-600';
      default: return 'text-gray-400 bg-gray-900/30 border-gray-600';
    }
  };

  const getPriorityColor = (priority: string) => {
    return priority === 'urgent' 
      ? 'text-red-400 bg-red-900/30' 
      : 'text-gray-400 bg-gray-800/50';
  };

  return (
    <DriverLayout>
      <div className="p-6 pb-24 text-white">
        {/* Header */}
        <div className="pt-12 mb-8">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mr-4">
              <Truck className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-gray-300">Good morning,</p>
              <h1 className="text-xl font-bold text-white">
                {driver?.name || 'Ahmed Al Driver'}
              </h1>
            </div>
          </div>
          <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
            <div className="flex items-center text-sm text-gray-300">
              <Truck className="w-4 h-4 mr-2" />
              {driver?.vehicle || 'Toyota Hiace - A12345'}
            </div>
          </div>
        </div>

        {/* Today's Stats */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span className="text-2xl font-bold text-white">{todayStats.completed}</span>
            </div>
            <div className="text-sm text-gray-300">Completed</div>
          </div>

          <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <Clock className="w-5 h-5 text-yellow-400" />
              <span className="text-2xl font-bold text-white">{todayStats.pending}</span>
            </div>
            <div className="text-sm text-gray-300">Pending</div>
          </div>

          <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              <span className="text-2xl font-bold text-white">AED {todayStats.earnings}</span>
            </div>
            <div className="text-sm text-gray-300">Today's Earnings</div>
          </div>

          <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <Star className="w-5 h-5 text-yellow-400" />
              <span className="text-2xl font-bold text-white">{todayStats.rating}</span>
            </div>
            <div className="text-sm text-gray-300">Rating</div>
          </div>
        </div>

        {/* Urgent Orders */}
        {urgentOrders.length > 0 && (
          <div className="mb-8">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center">
              <AlertCircle className="w-5 h-5 text-red-400 mr-2" />
              Urgent Orders
            </h2>
            <div className="space-y-3">
              {urgentOrders.map((order) => (
                <div key={order.id} className="bg-red-900/20 border border-red-600/30 rounded-xl p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center mb-2">
                        <span className="text-white font-semibold">#{order.barcode}</span>
                        <span className="ml-2 px-2 py-1 text-xs bg-red-600 text-white rounded-full">
                          URGENT
                        </span>
                      </div>
                      <p className="text-gray-300 text-sm">{order.customerName}</p>
                    </div>
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(order.status)}`}>
                      {order.status.replace('_', ' ').toUpperCase()}
                    </span>
                  </div>
                  <div className="flex items-center text-gray-300 text-sm">
                    <MapPin className="w-4 h-4 mr-2" />
                    {order.pickupAddress}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-white mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            <button className="bg-blue-600 hover:bg-blue-700 rounded-xl p-4 text-left transition-colors">
              <Package className="w-6 h-6 text-white mb-2" />
              <div className="text-white font-semibold text-sm">Scan Barcode</div>
            </button>
            
            <button className="bg-green-600 hover:bg-green-700 rounded-xl p-4 text-left transition-colors">
              <MapPin className="w-6 h-6 text-white mb-2" />
              <div className="text-white font-semibold text-sm">Start Route</div>
            </button>
          </div>
        </div>

        {/* Today's Orders */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-white mb-4">Today's Orders</h2>
          <div className="space-y-3">
            {assignedOrders.slice(0, 3).map((order) => (
              <div key={order.id} className="bg-gray-800 rounded-xl p-4 border border-gray-700">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center mb-2">
                      <Package className="w-4 h-4 text-gray-400 mr-2" />
                      <span className="text-white font-semibold">#{order.barcode}</span>
                      {order.priority === 'urgent' && (
                        <span className="ml-2 px-2 py-1 text-xs bg-red-600 text-white rounded-full">
                          URGENT
                        </span>
                      )}
                    </div>
                    <p className="text-gray-300 text-sm">{order.customerName}</p>
                    <p className="text-gray-400 text-xs">{order.customerPhone}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(order.status)}`}>
                    {order.status.replace('_', ' ').toUpperCase()}
                  </span>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center text-gray-300">
                    <MapPin className="w-3 h-3 mr-2" />
                    <span className="truncate">{order.pickupAddress}</span>
                  </div>
                  <div className="text-gray-400 text-xs">
                    Items: {order.items.join(', ')}
                  </div>
                </div>

                {order.status === 'assigned' && (
                  <button className="w-full mt-3 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors">
                    Start Pickup
                  </button>
                )}

                {order.status === 'picked_up' && (
                  <button className="w-full mt-3 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors">
                    Mark In Transit
                  </button>
                )}

                {order.status === 'in_transit' && (
                  <button className="w-full mt-3 bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors">
                    Complete Delivery
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Performance Today */}
        <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
          <h3 className="text-white font-semibold mb-3">Today's Performance</h3>
          <div className="flex justify-between items-center">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">5</div>
              <div className="text-xs text-gray-400">Deliveries</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400">45km</div>
              <div className="text-xs text-gray-400">Distance</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-400">6.2h</div>
              <div className="text-xs text-gray-400">Work Time</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-400">98%</div>
              <div className="text-xs text-gray-400">On Time</div>
            </div>
          </div>
        </div>
      </div>

      <DriverNavigation />
    </DriverLayout>
  );
}