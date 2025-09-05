'use client';

interface DriverLayoutProps {
  children: React.ReactNode;
  className?: string;
}

export default function DriverLayout({ children, className = '' }: DriverLayoutProps) {
  return (
    <div className={`min-h-screen bg-gray-900 flex flex-col max-w-md mx-auto relative ${className}`}>
      <div className="flex-1 overflow-y-auto">
        {children}
      </div>
    </div>
  );
}