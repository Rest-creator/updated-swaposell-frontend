import React from 'react';
import { X, Rocket } from 'lucide-react';

interface ComingSoonModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ComingSoonModal: React.FC<ComingSoonModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const handleBookTestDrive = () => {
    // Dummy action - in real app this would navigate to booking flow
    console.log('Booking test drive...');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 p-6 animate-scale-in">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 transition-colors"
        >
          <X className="w-5 h-5 text-neutral-500" />
        </button>

        {/* Content */}
        <div className="text-center">
          {/* Icon */}
          <div className="w-16 h-16 bg-gradient-to-br from-brand-primary to-brand-secondary rounded-full flex items-center justify-center mx-auto mb-4">
            <Rocket className="w-8 h-8 text-white" />
          </div>

          {/* Title */}
          <h2 className="text-2xl font-bold text-neutral-800 mb-2">
            Swaposell is Coming Soon 🚀
          </h2>

          {/* Message */}
          <p className="text-neutral-600 mb-6 leading-relaxed">
            Book a test drive and be the first to experience the marketplace.
          </p>

          {/* Button */}
          <button
            onClick={handleBookTestDrive}
            className="btn-brand w-full py-3 text-base font-semibold"
          >
            Book a Test Drive
          </button>
        </div>
      </div>
    </div>
  );
};