import { sendConversionEvent } from './conversion-api';

declare global {
  interface Window {
    fbq: (action: string, event: string, data?: Record<string, unknown>) => void;
    dataLayer: Array<Record<string, unknown>>;
  }
}

const pushToDataLayer = (eventData: Record<string, unknown>) => {
  if (typeof window !== 'undefined' && window.dataLayer) {
    window.dataLayer.push(eventData);
  }
};

export const trackEvent = (
  eventName: string,
  data?: Record<string, unknown>,
  leadData?: { email?: string; phone?: string; name?: string; leadId?: string }
) => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', eventName, data);
    sendConversionEvent(eventName, data, leadData);
  }

  pushToDataLayer({
    event: eventName,
    ...data,
  });
};

export const trackPageView = () => {
  trackEvent('PageView');
};

export const trackViewContent = (contentName: string) => {
  trackEvent('ViewContent', {
    content_name: contentName,
    content_category: 'mentoria'
  });
};

export const trackContact = (method: string = 'whatsapp') => {
  trackEvent('Contact', {
    contact_method: method
  });
};

export const trackLead = (source: string) => {
  trackEvent('Lead', {
    content_name: 'Mentoria Emergências Pediátricas',
    source: source
  });
};

export const trackInitiateCheckout = () => {
  trackEvent('InitiateCheckout', {
    content_name: 'Mentoria Emergências Pediátricas',
    content_category: 'mentoria',
    currency: 'BRL'
  });
};

export const trackCustomEvent = (eventName: string, data?: Record<string, unknown>) => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('trackCustom', eventName, data);
  }

  pushToDataLayer({
    event: eventName,
    event_category: 'custom',
    ...data,
  });
};

export const trackCompleteRegistration = (data: { email: string; name: string; phone: string }) => {
  trackEvent(
    'CompleteRegistration',
    {
      content_name: 'Lead Form Submission',
      status: 'pending_verification',
    },
    data
  );
};

export const trackSubmitApplication = () => {
  trackEvent('SubmitApplication', {
    content_name: 'Email Verification Code Submitted',
    content_category: 'mentoria'
  });
};

export const trackQualifiedLead = (data: { email: string; name: string; phone: string; leadId: string }) => {
  trackEvent(
    'Lead',
    {
      content_name: 'Qualified Lead - Email Verified',
      content_category: 'mentoria',
      status: 'qualified',
      value: 1,
      currency: 'BRL',
    },
    data
  );

  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('trackCustom', 'QualifiedLead', {
      verified: true
    });
  }
};

export const trackFormView = (location: string) => {
  trackEvent('ViewContent', {
    content_type: 'lead_form',
    content_name: 'Lead Capture Form',
    content_category: 'form',
    source: location,
  });

  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('trackCustom', 'FormView', {
      form_type: 'lead_capture',
      location: location
    });
  }

  pushToDataLayer({
    event: 'form_view',
    form_type: 'lead_capture',
    form_location: location,
  });
};

export const trackFormStart = (location: string) => {
  trackCustomEvent('FormStart', {
    form_type: 'lead_capture',
    location: location,
    step: 'initial'
  });

  pushToDataLayer({
    event: 'form_start',
    form_type: 'lead_capture',
    form_location: location,
  });
};

export const trackFormFieldInteraction = (fieldName: string) => {
  trackCustomEvent('FormFieldInteraction', {
    field_name: fieldName,
    interaction_type: 'focus'
  });
};

export const trackFormValidationError = (fieldName: string, errorMessage: string) => {
  trackCustomEvent('FormValidationError', {
    field_name: fieldName,
    error_message: errorMessage
  });
};

export const trackVerificationCodeRequest = (data: { email: string; name: string; phone: string }) => {
  trackEvent('Lead', {
    content_name: 'Verification Code Requested',
    content_category: 'mentoria',
    status: 'code_requested',
    value: 0.5,
    currency: 'BRL',
  }, data);

  trackCustomEvent('VerificationCodeRequested', {
    step: 'verification_initiated'
  });
};

export const trackVerificationCodeEntered = (codeLength: number) => {
  trackCustomEvent('VerificationCodeEntered', {
    code_length: codeLength,
    step: 'code_entered'
  });
};

export const trackVerificationSuccess = (data: { email: string; name: string; phone: string; leadId: string }) => {
  trackCustomEvent('VerificationSuccess', {
    step: 'verified',
    lead_id: data.leadId
  });
};

export const trackVerificationError = (errorType: string) => {
  trackCustomEvent('VerificationError', {
    error_type: errorType,
    step: 'verification_failed'
  });
};

export const trackWhatsAppRedirect = (location: string, leadId: string) => {
  trackEvent('Contact', {
    contact_method: 'whatsapp',
    source: location,
    status: 'qualified_redirect',
    value: 2,
    currency: 'BRL',
  }, { leadId });

  trackCustomEvent('WhatsAppRedirect', {
    location: location,
    lead_id: leadId,
    timestamp: new Date().toISOString()
  });
};

export const trackButtonClick = (buttonName: string, location: string) => {
  trackCustomEvent('ButtonClick', {
    button_name: buttonName,
    location: location,
    timestamp: new Date().toISOString()
  });

  pushToDataLayer({
    event: 'button_click',
    button_name: buttonName,
    button_location: location,
  });
};

export const trackSectionView = (sectionName: string) => {
  trackCustomEvent('SectionView', {
    section_name: sectionName,
    timestamp: new Date().toISOString()
  });

  pushToDataLayer({
    event: 'section_view',
    section_name: sectionName,
  });
};

export const trackScrollDepth = (depth: number) => {
  trackCustomEvent('ScrollDepth', {
    depth_percentage: depth,
    timestamp: new Date().toISOString()
  });

  pushToDataLayer({
    event: 'scroll_depth',
    scroll_percentage: depth,
  });
};

export const trackTimeOnPage = (seconds: number) => {
  trackCustomEvent('TimeOnPage', {
    time_seconds: seconds,
    timestamp: new Date().toISOString()
  });

  pushToDataLayer({
    event: 'time_on_page',
    time_seconds: seconds,
  });
};

export const trackModalClose = (modalName: string, step: string) => {
  trackCustomEvent('ModalClose', {
    modal_name: modalName,
    current_step: step,
    timestamp: new Date().toISOString()
  });

  pushToDataLayer({
    event: 'modal_close',
    modal_name: modalName,
    modal_step: step,
  });
};

export const trackResendCode = () => {
  trackCustomEvent('ResendVerificationCode', {
    timestamp: new Date().toISOString()
  });

  pushToDataLayer({
    event: 'resend_code',
  });
};

export const trackVideoPlay = (videoId: string, location: string) => {
  trackCustomEvent('VideoPlay', {
    video_id: videoId,
    location: location,
    timestamp: new Date().toISOString()
  });

  pushToDataLayer({
    event: 'video_play',
    video_id: videoId,
    video_location: location,
  });
};

export const trackFAQClick = (question: string, index: number) => {
  trackCustomEvent('FAQClick', {
    question: question.substring(0, 50),
    question_index: index,
    timestamp: new Date().toISOString()
  });

  pushToDataLayer({
    event: 'faq_click',
    question_index: index,
  });
};
