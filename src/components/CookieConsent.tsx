import React, { useState, useEffect } from 'react';
import { Cookie } from 'lucide-react';
import { Button } from './ui/Button';
import { cn } from '../utils/cn';

interface CookieConsentProps {
  onOpenPrivacy: () => void;
}

export const CookieConsent: React.FC<CookieConsentProps> = ({ onOpenPrivacy }) => {
  const [shouldRender, setShouldRender] = useState(() => {
    if (typeof window !== 'undefined') {
      return !localStorage.getItem('cookie-consent-accepted');
    }
    return false;
  });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (shouldRender) {
      // Slight delay for smooth slide-up transition after load
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [shouldRender]);

  const handleAccept = () => {
    // Slide down first
    setIsVisible(false);
    // Wait for animation to finish, then set state and store in localStorage
    setTimeout(() => {
      localStorage.setItem('cookie-consent-accepted', 'true');
      setShouldRender(false);
    }, 500);
  };

  if (!shouldRender) return null;

  return (
    <div
      className={cn(
        "fixed bottom-0 left-0 right-0 z-50 p-4 md:py-5 md:px-8",
        "bg-white/95 backdrop-blur-md border-t border-slate-200/80 shadow-[0_-10px_40px_rgba(0,0,0,0.08)]",
        "transition-transform duration-500 ease-out transform font-sans",
        isVisible ? "translate-y-0" : "translate-y-full"
      )}
    >
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Text Section with Icon */}
        <div className="flex items-start gap-3.5 max-w-4xl text-center md:text-left">
          <div className="hidden sm:flex p-2 bg-primary/5 rounded-xl text-primary shrink-0">
            <Cookie className="w-5 h-5 animate-pulse" />
          </div>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
            We use cookies to improve your experience and analyze site traffic. By continuing to use this site, you consent to our use of cookies in accordance with our{' '}
            <button
              onClick={onOpenPrivacy}
              className="text-primary font-semibold hover:text-primary-dark hover:underline transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20 rounded px-1"
            >
              Privacy Policy
            </button>
            .
          </p>
        </div>

        {/* Action Button */}
        <div className="flex shrink-0 w-full md:w-auto">
          <Button
            onClick={handleAccept}
            variant="primary"
            size="sm"
            className="w-full md:w-auto h-9 px-6 font-medium shadow-sm active:scale-95 transition-transform"
          >
            Accept
          </Button>
        </div>
      </div>
    </div>
  );
};
