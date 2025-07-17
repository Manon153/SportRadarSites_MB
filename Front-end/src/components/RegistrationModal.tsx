import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import FocusLock from 'react-focus-lock';
import RegistrationForm from './RegistrationForm';

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

const RegistrationModal = ({ isOpen, onClose }: Props) => {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm transition-opacity"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="registration-title"
    >
      <FocusLock>
        <div
          className="bg-white rounded-xl shadow-xl relative max-w-3xl w-full mx-4 animate-fade-in"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
          >
            <X size={24} />
          </button>
          <RegistrationForm />
        </div>
      </FocusLock>
    </div>
  );
};

export default RegistrationModal;
