'use client';

import MobileLayout from '@/components/Layout/MobileLayout';
import BottomNavigation from '@/components/Navigation/BottomNavigation';
import { Plus } from 'lucide-react';

export default function BoxesPage() {
  const mockBoxes = [
    {
      id: '1',
      barcode: 'SS001234',
      status: 'stored' as const,
      createdAt: '2024-01-15',
      items: ['Winter clothes', 'Books'],
    },
    {
      id: '2', 
      barcode: 'SS001235',
      status: 'in_transit' as const,
      createdAt: '2024-01-14',
      items: ['Electronics', 'Documents'],
    },
    {
      id: '3',
      barcode: 'SS001236', 
      status: 'delivered' as const,
      createdAt: '2024-01-10',
      items: ['Furniture'],
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'stored': return 'bg-green-100 text-green-800';
      case 'in_transit': return 'bg-yellow-100 text-yellow-800';
      case 'delivered': return 'bg-gray-100 text-gray-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'stored': return 'Stored';
      case 'in_transit': return 'In Transit';
      case 'delivered': return 'Delivered';
      default: return 'Unknown';
    }
  };

  return (
    <MobileLayout>
      <div className="p-6 pb-24">
        {/* Header */}
        <div className="flex justify-between items-center mb-6 pt-12">
          <h1 className="text-2xl font-bold text-gray-900">My Boxes</h1>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center font-semibold hover:bg-blue-700 transition-colors">
            <Plus size={16} className="mr-2" />
            New Box
          </button>
        </div>

        {/* Boxes List */}
        <div className="space-y-4">
          {mockBoxes.map((box) => (
            <div
              key={box.id}
              className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100"
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg font-bold text-gray-900">
                  #{box.barcode}
                </h3>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(box.status)}`}
                >
                  {getStatusText(box.status)}
                </span>
              </div>
              
              <p className="text-gray-600 text-sm mb-3">
                Created: {box.createdAt}
              </p>
              
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-2">Items:</p>
                <div className="space-y-1">
                  {box.items.map((item, index) => (
                    <p key={index} className="text-sm text-gray-600 ml-2">
                      • {item}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {mockBoxes.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">📦</div>
            <h3 className="text-lg font-semibold text-gray-600 mb-2">No boxes yet</h3>
            <p className="text-gray-500">Create your first storage box to get started</p>
          </div>
        )}
      </div>

      <BottomNavigation />
    </MobileLayout>
  );
}