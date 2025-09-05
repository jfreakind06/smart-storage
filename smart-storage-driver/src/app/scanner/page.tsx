'use client';

import { useState } from 'react';
import { useDriver } from '@/contexts/DriverContext';
import DriverLayout from '@/components/Layout/DriverLayout';
import DriverNavigation from '@/components/Navigation/DriverNavigation';
import { 
  QrCode, 
  Camera, 
  Package, 
  User, 
  MapPin,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';

export default function ScannerPage() {
  const [scannedCode, setScannedCode] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scannedOrder, setScannedOrder] = useState<any>(null);
  const { assignedOrders, updateOrderStatus } = useDriver();

  const handleBarcodeInput = (barcode: string) => {
    setScannedCode(barcode);
    
    // Find order by barcode
    const order = assignedOrders.find(o => o.barcode === barcode);
    if (order) {
      setScannedOrder(order);
    } else {
      setScannedOrder(null);
      alert('Order not found or not assigned to you');
    }
  };

  const handleUpdateStatus = async (orderId: string, newStatus: string) => {
    try {
      await updateOrderStatus(orderId, newStatus as any);
      setScannedOrder(prev => prev ? { ...prev, status: newStatus } : null);
      alert(`Order status updated to ${newStatus.replace('_', ' ')}`);
    } catch (error) {
      alert('Failed to update order status');
    }
  };

  const simulateScanner = () => {
    setIsScanning(true);
    // Simulate scanning delay
    setTimeout(() => {
      const randomOrder = assignedOrders[Math.floor(Math.random() * assignedOrders.length)];
      if (randomOrder) {
        handleBarcodeInput(randomOrder.barcode);
      }
      setIsScanning(false);
    }, 2000);
  };

  const getNextAction = (status: string) => {
    switch (status) {
      case 'assigned': return { text: 'Mark as Picked Up', action: 'picked_up', color: 'bg-blue-600 hover:bg-blue-700' };
      case 'picked_up': return { text: 'Mark In Transit', action: 'in_transit', color: 'bg-purple-600 hover:bg-purple-700' };
      case 'in_transit': return { text: 'Mark Delivered', action: 'delivered', color: 'bg-green-600 hover:bg-green-700' };
      case 'delivered': return { text: 'Completed', action: null, color: 'bg-gray-600' };
      default: return { text: 'Unknown Status', action: null, color: 'bg-gray-600' };
    }
  };

  return (
    <DriverLayout>
      <div className="p-6 pb-24 text-white">
        {/* Header */}
        <div className="pt-12 mb-8 text-center">
          <h1 className="text-2xl font-bold text-white mb-2">Barcode Scanner</h1>
          <p className="text-gray-300">Scan boxes to update delivery status</p>
        </div>

        {/* Scanner Interface */}
        <div className="mb-8">
          <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 text-center">
            {isScanning ? (
              <div className="space-y-4">
                <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto animate-pulse">
                  <QrCode className="w-10 h-10 text-white" />
                </div>
                <p className="text-blue-400 font-medium">Scanning...</p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="w-20 h-20 bg-gray-700 rounded-full flex items-center justify-center mx-auto">
                  <QrCode className="w-10 h-10 text-gray-400" />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Enter Barcode Manually
                  </label>
                  <input
                    type="text"
                    placeholder="SS001234"
                    value={scannedCode}
                    onChange={(e) => setScannedCode(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        handleBarcodeInput(scannedCode);
                      }
                    }}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center font-mono"
                  />
                </div>

                <div className="space-y-3">
                  <button
                    onClick={simulateScanner}
                    disabled={isScanning}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-xl font-semibold transition-colors flex items-center justify-center"
                  >
                    <Camera className="w-5 h-5 mr-2" />
                    Use Camera Scanner
                  </button>
                  
                  <button
                    onClick={() => handleBarcodeInput(scannedCode)}
                    disabled={!scannedCode}
                    className="w-full bg-gray-600 hover:bg-gray-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white py-3 px-4 rounded-xl font-semibold transition-colors"
                  >
                    Scan Manual Input
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Scanned Order Details */}
        {scannedOrder && (
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white">Order Found</h3>
              <CheckCircle className="w-6 h-6 text-green-400" />
            </div>

            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center mb-2">
                    <Package className="w-4 h-4 text-gray-400 mr-2" />
                    <span className="text-white font-semibold">#{scannedOrder.barcode}</span>
                    {scannedOrder.priority === 'urgent' && (
                      <span className="ml-2 px-2 py-1 text-xs bg-red-600 text-white rounded-full">
                        URGENT
                      </span>
                    )}
                  </div>
                  <div className="flex items-center text-gray-300 text-sm mb-1">
                    <User className="w-3 h-3 mr-2" />
                    {scannedOrder.customerName}
                  </div>
                  <div className="flex items-center text-gray-300 text-sm">
                    <MapPin className="w-3 h-3 mr-2" />
                    {scannedOrder.pickupAddress}
                  </div>
                </div>
                <span className={`px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(scannedOrder.status)}`}>
                  {scannedOrder.status.replace('_', ' ').toUpperCase()}
                </span>
              </div>

              <div className="pt-4 border-t border-gray-700">
                <p className="text-sm font-medium text-gray-300 mb-2">Items:</p>
                <div className="space-y-1">
                  {scannedOrder.items.map((item: string, index: number) => (
                    <p key={index} className="text-sm text-gray-400 ml-2">• {item}</p>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              {(() => {
                const action = getNextAction(scannedOrder.status);
                return action.action ? (
                  <button
                    onClick={() => handleUpdateStatus(scannedOrder.id, action.action)}
                    className={`w-full py-3 px-4 rounded-xl font-semibold text-white transition-colors ${action.color}`}
                  >
                    {action.text}
                  </button>
                ) : (
                  <div className="text-center py-3">
                    <CheckCircle className="w-8 h-8 text-green-400 mx-auto mb-2" />
                    <p className="text-green-400 font-medium">Order Completed</p>
                  </div>
                );
              })()}
            </div>
          </div>
        )}

        {/* Recent Scans */}
        <div>
          <h2 className="text-lg font-bold text-white mb-4">Recent Scans</h2>
          <div className="space-y-2">
            <div className="bg-gray-800 rounded-lg p-3 border border-gray-700 flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center mr-3">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">SS001230</p>
                  <p className="text-gray-400 text-xs">5 min ago</p>
                </div>
              </div>
              <span className="text-xs text-green-400">Delivered</span>
            </div>

            <div className="bg-gray-800 rounded-lg p-3 border border-gray-700 flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-3">
                  <Package className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">SS001229</p>
                  <p className="text-gray-400 text-xs">12 min ago</p>
                </div>
              </div>
              <span className="text-xs text-blue-400">Picked Up</span>
            </div>
          </div>
        </div>
      </div>

      <DriverNavigation />
    </DriverLayout>
  );
}