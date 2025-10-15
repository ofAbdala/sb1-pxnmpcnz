import { createContext, useContext, useState, ReactNode } from 'react';

interface LeadData {
  id?: string;
  name: string;
  email: string;
  phone: string;
  ctaLocation: string;
  whatsappMessage: string;
}

interface LeadCaptureContextType {
  isOpen: boolean;
  leadData: LeadData | null;
  openModal: (ctaLocation: string, whatsappMessage: string) => void;
  closeModal: () => void;
  setLeadData: (data: LeadData) => void;
}

const LeadCaptureContext = createContext<LeadCaptureContextType | undefined>(undefined);

export const LeadCaptureProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [leadData, setLeadDataState] = useState<LeadData | null>(null);

  const openModal = (ctaLocation: string, whatsappMessage: string) => {
    setLeadDataState({
      name: '',
      email: '',
      phone: '',
      ctaLocation,
      whatsappMessage,
    });
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setTimeout(() => {
      setLeadDataState(null);
    }, 300);
  };

  const setLeadData = (data: LeadData) => {
    setLeadDataState(data);
  };

  return (
    <LeadCaptureContext.Provider
      value={{
        isOpen,
        leadData,
        openModal,
        closeModal,
        setLeadData,
      }}
    >
      {children}
    </LeadCaptureContext.Provider>
  );
};

export const useLeadCapture = () => {
  const context = useContext(LeadCaptureContext);
  if (context === undefined) {
    throw new Error('useLeadCapture must be used within a LeadCaptureProvider');
  }
  return context;
};
