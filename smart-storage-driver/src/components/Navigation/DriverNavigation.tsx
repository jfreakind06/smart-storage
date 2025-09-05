'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Route, QrCode, DollarSign } from 'lucide-react';

const navItems = [
  { href: '/dashboard', icon: Home, label: 'Home' },
  { href: '/routes', icon: Route, label: 'Routes' },
  { href: '/scanner', icon: QrCode, label: 'Scanner' },
  { href: '/earnings', icon: DollarSign, label: 'Earnings' },
];

export default function DriverNavigation() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-gray-800 border-t border-gray-700">
      <div className="flex justify-around py-2">
        {navItems.map(({ href, icon: Icon, label }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors ${
                isActive 
                  ? 'text-blue-400' 
                  : 'text-gray-400 hover:text-blue-400'
              }`}
            >
              <Icon size={24} />
              <span className="text-xs font-medium mt-1">{label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}