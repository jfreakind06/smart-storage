'use client';

interface MobileLayoutProps {
  children: React.ReactNode;
  className?: string;
}

export default function MobileLayout({ children, className = '' }: MobileLayoutProps) {
  return (
    <div className={`min-h-screen bg-gray-50 flex flex-col max-w-md mx-auto relative ${className}`}>
      <div className="flex-1 overflow-y-auto">
        {children}
      </div>
    </div>
  );
}