'use client';

import { useState, useEffect, useRef, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import MobileLayout from '@/components/Layout/MobileLayout';
import { ArrowLeft } from 'lucide-react';

function VerifyOTPPageContent() {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [timer, setTimer] = useState(60);
  const router = useRouter();
  const searchParams = useSearchParams();
  const { sendOTP, verifyOTP } = useAuth();
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const phoneNumber = searchParams.get('phone');
  const email = searchParams.get('email');
  const contactMethod = phoneNumber || email;

  useEffect(() => {
    if (!contactMethod) {
      router.push('/login');
      return;
    }

    const interval = setInterval(() => {
      setTimer(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [contactMethod, router]);

  const handleOTPChange = (value: string, index: number) => {
    if (value.length <= 1) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      // Auto-focus next input
      if (value && index < 5) {
        inputRefs.current[index + 1]?.focus();
      }

      // Auto-verify when all digits entered
      if (index === 5 && value) {
        const completeOtp = newOtp.join('');
        if (completeOtp.length === 6) {
          handleVerifyOTP(completeOtp);
        }
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyOTP = async (otpCode?: string) => {
    const codeToVerify = otpCode || otp.join('');
    
    if (codeToVerify.length !== 6) {
      alert('Please enter all 6 digits');
      return;
    }

    setIsLoading(true);
    try {
      await verifyOTP({
        phoneNumber: phoneNumber || undefined,
        email: email || undefined,
        otp: codeToVerify,
      });
      
      router.push('/dashboard');
    } catch (error) {
      alert('Invalid verification code. Please try again.');
      setOtp(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    if (timer > 0) return;

    try {
      await sendOTP({
        phoneNumber: phoneNumber || undefined,
        email: email || undefined,
      });
      setTimer(60);
      alert('New verification code sent!');
    } catch (error) {
      alert('Failed to resend code. Please try again.');
    }
  };

  return (
    <MobileLayout>
      <div className="flex flex-col justify-center min-h-screen p-6">
        <button
          onClick={() => router.back()}
          className="flex items-center text-blue-600 mb-8 self-start"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back
        </button>

        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Enter Verification Code
          </h1>
          <p className="text-gray-600 leading-relaxed">
            We sent a 6-digit code to<br />
            <span className="font-medium">{contactMethod}</span>
          </p>
        </div>

        <div className="flex justify-between mb-8">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(ref) => (inputRefs.current[index] = ref)}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleOTPChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`w-12 h-14 text-center text-xl font-semibold border-2 rounded-xl ${
                digit 
                  ? 'border-blue-600 bg-blue-50' 
                  : 'border-gray-300'
              } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
              autoFocus={index === 0}
            />
          ))}
        </div>

        <button
          onClick={() => handleVerifyOTP()}
          disabled={isLoading}
          className={`w-full py-3 px-4 rounded-xl font-semibold text-white transition-colors mb-8 ${
            isLoading 
              ? 'bg-gray-400 cursor-not-allowed' 
              : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {isLoading ? 'Verifying...' : 'Verify Code'}
        </button>

        <div className="text-center">
          <span className="text-gray-600 text-sm">Didn't receive the code? </span>
          <button
            onClick={handleResendOTP}
            disabled={timer > 0}
            className={`text-sm font-semibold ${
              timer > 0 
                ? 'text-gray-400 cursor-not-allowed' 
                : 'text-blue-600 hover:text-blue-700'
            }`}
          >
            {timer > 0 ? `Resend in ${timer}s` : 'Resend'}
          </button>
        </div>
      </div>
    </MobileLayout>
  );
}

export default function VerifyOTPPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <VerifyOTPPageContent />
    </Suspense>
  );
}