import { MessageCircle } from 'lucide-react';
import { trackCtaClick } from '../lib/supabase';
import { generateSessionId } from '../lib/utils';
import { useLeadCapture } from '../hooks/useLeadCapture';
import { trackButtonClick } from '../lib/facebook-pixel';

interface WhatsAppButtonProps {
  location: string;
  message: string;
  variant?: 'floating' | 'primary' | 'secondary';
  children?: React.ReactNode;
  className?: string;
}

export const WhatsAppButton = ({
  location,
  message,
  variant = 'primary',
  children,
  className = ''
}: WhatsAppButtonProps) => {
  const { openModal } = useLeadCapture();

  const handleClick = () => {
    const sessionId = generateSessionId();
    trackCtaClick(sessionId, location, message).catch(() => {});
    trackButtonClick(children?.toString() || 'CTA Button', location);
    openModal(location, message);
  };

  if (variant === 'floating') {
    return (
      <button
        onClick={handleClick}
        type="button"
        className="fixed bottom-6 right-6 z-50 bg-neon-green hover:bg-neon-greenDark text-black rounded-full p-5 shadow-[0_0_30px_rgba(0,255,136,0.15)] hover:shadow-[0_0_50px_rgba(0,255,136,0.05)] transition-all duration-300 hover:scale-110 active:scale-95 group border-2 border-neon-green touch-manipulation cursor-pointer animate-glow"
        aria-label="Falar no WhatsApp"
      >
        <MessageCircle className="w-7 h-7 group-hover:rotate-12 transition-transform duration-300" />
      </button>
    );
  }

  if (variant === 'secondary') {
    return (
      <button
        onClick={handleClick}
        type="button"
        className={`inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-neon-green text-neon-green rounded-full text-sm font-bold backdrop-blur-sm shadow-[0_0_20px_rgba(0,255,136,0.15)] transition-all duration-300 min-h-[44px] touch-manipulation cursor-pointer hover:bg-neon-green hover:text-black ${className}`}
      >
        <MessageCircle className="w-4 h-4" />
        <span>{children}</span>
      </button>
    );
  }

  return (
    <button
      onClick={handleClick}
      type="button"
      className={`inline-flex items-center justify-center gap-2 px-6 py-3 bg-neon-green hover:bg-neon-greenDark text-black rounded-full text-sm font-bold shadow-[0_0_30px_rgba(0,255,136,0.15)] transition-all duration-300 min-h-[44px] touch-manipulation cursor-pointer ${className}`}
    >
      <MessageCircle className="w-4 h-4" />
      <span>{children}</span>
    </button>
  );
};
