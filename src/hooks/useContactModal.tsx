'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import ContactModal from '@/components/ui/ContactModal';

interface ContactModalContextValue {
  isOpen: boolean;
  open: (inquiryType?: string) => void;
  close: () => void;
  inquiryType: string;
}

const ContactModalContext = createContext<ContactModalContextValue | null>(
  null
);

export function ContactModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [inquiryType, setInquiryType] = useState('견적 요청');

  const open = useCallback((type: string = '견적 요청') => {
    setInquiryType(type);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ isOpen, open, close, inquiryType }),
    [isOpen, open, close, inquiryType]
  );

  return (
    <ContactModalContext.Provider value={value}>
      {children}
      {/* Mounted only while open, so every open starts from fresh state. */}
      {isOpen && <ContactModal />}
    </ContactModalContext.Provider>
  );
}

export function useContactModal() {
  const ctx = useContext(ContactModalContext);
  if (!ctx) {
    throw new Error('useContactModal must be used within ContactModalProvider');
  }
  return ctx;
}
