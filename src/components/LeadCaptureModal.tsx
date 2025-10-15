import { useState, useEffect } from 'react';
import { X, Mail, User, Phone, Check, Loader2, Sparkles } from 'lucide-react';
import { useLeadCapture } from '../hooks/useLeadCapture';
import { createLead, updateLeadWhatsAppRedirect, checkLeadExists } from '../lib/supabase';
import { generateSessionId, openWhatsApp } from '../lib/utils';
import {
  trackCompleteRegistration,
  trackSubmitApplication,
  trackQualifiedLead,
  trackFormView,
  trackFormStart,
  trackFormFieldInteraction,
  trackFormValidationError,
  trackVerificationCodeRequest,
  trackVerificationCodeEntered,
  trackVerificationSuccess,
  trackVerificationError,
  trackWhatsAppRedirect,
  trackModalClose,
  trackResendCode
} from '../lib/facebook-pixel';

type ModalStep = 'form' | 'verification' | 'success';

export const LeadCaptureModal = () => {
  const { isOpen, leadData, closeModal, setLeadData } = useLeadCapture();
  const [step, setStep] = useState<ModalStep>('form');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [countdown, setCountdown] = useState(0);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });

  const [verificationCode, setVerificationCode] = useState('');
  const [formStartTracked, setFormStartTracked] = useState(false);

  useEffect(() => {
    if (isOpen && leadData?.ctaLocation) {
      trackFormView(leadData.ctaLocation);
    }

    if (!isOpen) {
      setTimeout(() => {
        setStep('form');
        setFormData({ name: '', email: '', phone: '' });
        setVerificationCode('');
        setError('');
        setCountdown(0);
        setFormStartTracked(false);
      }, 300);
    }
  }, [isOpen, leadData]);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string): boolean => {
    const cleanPhone = phone.replace(/\D/g, '');
    return cleanPhone.length >= 10 && cleanPhone.length <= 11;
  };

  const formatPhone = (value: string): string => {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length <= 2) return cleaned;
    if (cleaned.length <= 6) return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2)}`;
    if (cleaned.length <= 10) {
      return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 6)}-${cleaned.slice(6)}`;
    }
    return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 7)}-${cleaned.slice(7, 11)}`;
  };

  const handlePhoneChange = (value: string) => {
    const formatted = formatPhone(value);
    setFormData(prev => ({ ...prev, phone: formatted }));
  };

  const handleFieldFocus = (fieldName: string) => {
    if (!formStartTracked && leadData?.ctaLocation) {
      trackFormStart(leadData.ctaLocation);
      setFormStartTracked(true);
    }
    trackFormFieldInteraction(fieldName);
  };

  const handleModalClose = () => {
    trackModalClose('lead_capture', step);
    closeModal();
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (!formData.name.trim() || formData.name.trim().length < 2) {
        const errorMsg = 'Por favor, insira seu nome completo';
        trackFormValidationError('name', errorMsg);
        throw new Error(errorMsg);
      }

      if (!validateEmail(formData.email)) {
        const errorMsg = 'Por favor, insira um email válido';
        trackFormValidationError('email', errorMsg);
        throw new Error(errorMsg);
      }

      if (!validatePhone(formData.phone)) {
        const errorMsg = 'Por favor, insira um telefone válido';
        trackFormValidationError('phone', errorMsg);
        throw new Error(errorMsg);
      }

      const existingLead = await checkLeadExists(formData.email);

      if (existingLead?.verified) {
        trackQualifiedLead({
          email: formData.email,
          name: formData.name,
          phone: formData.phone,
          leadId: existingLead.id,
        });

        await updateLeadWhatsAppRedirect(existingLead.id);

        if (leadData) {
          trackWhatsAppRedirect(leadData.ctaLocation, existingLead.id);
          openWhatsApp(leadData.ctaLocation, leadData.whatsappMessage);
        }

        closeModal();
        return;
      }

      let lead;
      if (existingLead && !existingLead.verified) {
        lead = existingLead;
      } else {
        const sessionId = generateSessionId();
        lead = await createLead({
          sessionId,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          ctaLocation: leadData?.ctaLocation || 'unknown',
        });
      }

      setLeadData({
        ...leadData!,
        id: lead.id,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
      });

      trackCompleteRegistration({
        email: formData.email,
        name: formData.name,
        phone: formData.phone,
      });

      trackVerificationCodeRequest({
        email: formData.email,
        name: formData.name,
        phone: formData.phone,
      });

      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-verification-email`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({
            email: formData.email,
            name: formData.name,
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Erro ao enviar código de verificação');
      }

      const responseData = await response.json();

      if (responseData.devMode && responseData.code) {
        console.log('=== CÓDIGO DE VERIFICAÇÃO ===');
        console.log(`Código: ${responseData.code}`);
        console.log(`Email: ${formData.email}`);
        if (responseData.warning) {
          console.log(`Aviso: ${responseData.warning}`);
        }
        console.log('==============================');

        alert(`⚠️ Código de verificação:\n\n${responseData.code}\n\n${responseData.warning || 'Use este código para verificar seu email'}`);
      }

      setStep('verification');
      setCountdown(60);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ocorreu um erro. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerificationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (verificationCode.length !== 6) {
        const errorMsg = 'Por favor, insira o código de 6 dígitos';
        trackVerificationError('incomplete_code');
        throw new Error(errorMsg);
      }

      trackSubmitApplication();
      trackVerificationCodeEntered(verificationCode.length);

      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/verify-code`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({
            email: formData.email,
            code: verificationCode,
            leadId: leadData?.id,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        trackVerificationError(result.error === 'Código expirado' ? 'expired_code' : 'invalid_code');
        throw new Error(result.error || 'Código inválido. Tente novamente.');
      }

      trackVerificationSuccess({
        email: formData.email,
        name: formData.name,
        phone: formData.phone,
        leadId: leadData?.id || '',
      });

      trackQualifiedLead({
        email: formData.email,
        name: formData.name,
        phone: formData.phone,
        leadId: leadData?.id || '',
      });

      setStep('success');

      setTimeout(async () => {
        if (leadData?.id) {
          await updateLeadWhatsAppRedirect(leadData.id);
          trackWhatsAppRedirect(leadData.ctaLocation, leadData.id);
        }

        if (leadData) {
          openWhatsApp(leadData.ctaLocation, leadData.whatsappMessage);
        }

        closeModal();
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ocorreu um erro. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendCode = async () => {
    if (countdown > 0) return;

    setError('');
    setLoading(true);
    trackResendCode();

    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-verification-email`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({
            email: formData.email,
            name: formData.name,
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Erro ao reenviar código');
      }

      setCountdown(60);
      setVerificationCode('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao reenviar código. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fadeIn"
      style={{
        background: 'radial-gradient(ellipse at center, rgba(0,255,136,0.1) 0%, rgba(0,0,0,0.95) 70%)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
      }}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-neon-green/5 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-neon-green/5 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
      </div>

      <div
        className="relative w-full max-w-md animate-scaleIn"
        style={{
          background: 'linear-gradient(135deg, rgba(10,10,10,0.95) 0%, rgba(26,26,26,0.95) 100%)',
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          border: '1px solid rgba(0,255,136,0.2)',
          borderRadius: '24px',
          boxShadow: '0 8px 32px 0 rgba(0,255,136,0.15), inset 0 1px 0 0 rgba(255,255,255,0.05)',
        }}
      >
        <div
          className="absolute inset-0 rounded-3xl opacity-50 pointer-events-none"
          style={{
            background: 'linear-gradient(45deg, transparent 30%, rgba(0,255,136,0.03) 50%, transparent 70%)',
            backgroundSize: '200% 200%',
            animation: 'shimmer 3s infinite',
          }}
        />

        <button
          onClick={handleModalClose}
          className="absolute top-4 right-4 z-20 text-gray-400 hover:text-white transition-all duration-300 hover:rotate-90 hover:scale-110 group"
          aria-label="Fechar"
        >
          <div className="absolute inset-0 bg-neon-green/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <X className="w-6 h-6 relative z-10" />
        </button>

        <div className="p-8 relative z-10">
          <div className="mb-6 animate-fadeInDown">
            <div className="flex items-center gap-2 mb-4">
              {step === 'form' && (
                <>
                  <div className="relative group">
                    <div className="absolute inset-0 bg-neon-green/30 rounded-full blur-md animate-pulse" />
                    <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-neon-green to-neon-greenDark flex items-center justify-center shadow-lg shadow-neon-green/30 border-2 border-neon-green/50">
                      <span className="text-black font-bold">1</span>
                    </div>
                  </div>
                  <div className="h-1.5 flex-1 bg-gradient-to-r from-gray-700 to-gray-800 rounded-full relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
                  </div>
                  <div className="w-10 h-10 rounded-full bg-gray-800/50 border-2 border-gray-700/50 flex items-center justify-center backdrop-blur-sm">
                    <span className="text-gray-500 font-bold">2</span>
                  </div>
                </>
              )}
              {(step === 'verification' || step === 'success') && (
                <>
                  <div className="relative">
                    <div className="absolute inset-0 bg-neon-green/40 rounded-full blur-md animate-pulse" />
                    <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-neon-green to-neon-greenDark flex items-center justify-center shadow-lg shadow-neon-green/50">
                      <Check className="w-6 h-6 text-black animate-scaleIn" />
                    </div>
                  </div>
                  <div className="h-1.5 flex-1 bg-gradient-to-r from-neon-green to-neon-greenDark rounded-full shadow-lg shadow-neon-green/20 animate-slideRight" />
                  <div className="relative group">
                    <div className="absolute inset-0 bg-neon-green/30 rounded-full blur-md animate-pulse" />
                    <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-neon-green to-neon-greenDark flex items-center justify-center shadow-lg shadow-neon-green/30 border-2 border-neon-green/50">
                      <span className="text-black font-bold">2</span>
                    </div>
                  </div>
                </>
              )}
            </div>

            <h2 className="text-3xl font-bold text-white mb-2 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              {step === 'form' && 'Garantir Minha Vaga'}
              {step === 'verification' && 'Verificar Email'}
              {step === 'success' && 'Email Verificado!'}
            </h2>
            <p className="text-gray-400 text-sm">
              {step === 'form' && 'Preencha seus dados para continuar'}
              {step === 'verification' && 'Digite o código enviado para seu email'}
              {step === 'success' && 'Redirecionando para o WhatsApp...'}
            </p>
          </div>

          {error && (
            <div className="mb-4 p-4 bg-gradient-to-r from-red-500/10 to-red-600/10 border border-red-500/30 rounded-xl text-red-400 text-sm backdrop-blur-sm animate-slideDown">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                {error}
              </div>
            </div>
          )}

          {step === 'form' && (
            <form onSubmit={handleFormSubmit} className="space-y-4 animate-fadeInUp">
              <div className="group">
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2 transition-colors group-focus-within:text-neon-green">
                  Nome Completo
                </label>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-neon-green/0 via-neon-green/5 to-neon-green/0 rounded-xl opacity-0 group-focus-within:opacity-100 transition-opacity blur-xl pointer-events-none" />
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none z-10">
                    <User className="w-5 h-5 text-gray-400 transition-all group-focus-within:text-neon-green group-focus-within:scale-110" />
                  </div>
                  <input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    onFocus={() => handleFieldFocus('name')}
                    className="relative w-full pl-12 pr-4 py-3.5 bg-black/40 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-neon-green/50 focus:bg-black/60 transition-all duration-300 backdrop-blur-sm"
                    placeholder="Seu nome completo"
                    required
                  />
                </div>
              </div>

              <div className="group">
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2 transition-colors group-focus-within:text-neon-green">
                  Email
                </label>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-neon-green/0 via-neon-green/5 to-neon-green/0 rounded-xl opacity-0 group-focus-within:opacity-100 transition-opacity blur-xl pointer-events-none" />
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none z-10">
                    <Mail className="w-5 h-5 text-gray-400 transition-all group-focus-within:text-neon-green group-focus-within:scale-110" />
                  </div>
                  <input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    onFocus={() => handleFieldFocus('email')}
                    className="relative w-full pl-12 pr-4 py-3.5 bg-black/40 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-neon-green/50 focus:bg-black/60 transition-all duration-300 backdrop-blur-sm"
                    placeholder="seu@email.com"
                    required
                  />
                </div>
              </div>

              <div className="group">
                <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2 transition-colors group-focus-within:text-neon-green">
                  WhatsApp
                </label>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-neon-green/0 via-neon-green/5 to-neon-green/0 rounded-xl opacity-0 group-focus-within:opacity-100 transition-opacity blur-xl pointer-events-none" />
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none z-10">
                    <Phone className="w-5 h-5 text-gray-400 transition-all group-focus-within:text-neon-green group-focus-within:scale-110" />
                  </div>
                  <input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handlePhoneChange(e.target.value)}
                    onFocus={() => handleFieldFocus('phone')}
                    className="relative w-full pl-12 pr-4 py-3.5 bg-black/40 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-neon-green/50 focus:bg-black/60 transition-all duration-300 backdrop-blur-sm"
                    placeholder="(00) 00000-0000"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="relative w-full py-4 mt-6 bg-gradient-to-r from-neon-green to-neon-greenDark text-black font-bold rounded-xl transition-all duration-300 shadow-lg shadow-neon-green/30 hover:shadow-neon-green/50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    <span className="relative">Continuar</span>
                    <Sparkles className="w-4 h-4 animate-pulse" />
                  </>
                )}
              </button>
            </form>
          )}

          {step === 'verification' && (
            <form onSubmit={handleVerificationSubmit} className="space-y-6 animate-fadeInUp">
              <div className="group">
                <label htmlFor="code" className="block text-sm font-medium text-gray-300 mb-3 text-center">
                  Código de Verificação
                </label>
                <div className="relative">
                  <div className="absolute inset-0 bg-neon-green/10 rounded-2xl blur-2xl opacity-0 group-focus-within:opacity-100 transition-opacity animate-pulse" />
                  <input
                    id="code"
                    type="text"
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    onFocus={() => trackFormFieldInteraction('verification_code')}
                    className="relative w-full px-6 py-5 bg-black/60 border-2 border-gray-700/50 rounded-2xl text-white text-center text-3xl tracking-[0.5em] font-mono placeholder-gray-600 focus:outline-none focus:border-neon-green/70 focus:bg-black/80 transition-all duration-300 backdrop-blur-sm shadow-inner"
                    placeholder="000000"
                    maxLength={6}
                    required
                  />
                </div>
                <p className="mt-3 text-xs text-gray-400 text-center animate-fadeIn">
                  Código enviado para <span className="text-neon-green font-semibold">{formData.email}</span>
                </p>
              </div>

              <button
                type="submit"
                disabled={loading || verificationCode.length !== 6}
                className="relative w-full py-4 bg-gradient-to-r from-neon-green to-neon-greenDark text-black font-bold rounded-xl transition-all duration-300 shadow-lg shadow-neon-green/30 hover:shadow-neon-green/50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Verificando...
                  </>
                ) : (
                  <>
                    <Check className="w-5 h-5" />
                    <span className="relative">Verificar Código</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleResendCode}
                disabled={countdown > 0 || loading}
                className="w-full py-3 text-sm text-gray-400 hover:text-neon-green transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105"
              >
                {countdown > 0 ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-gray-500 border-t-neon-green rounded-full animate-spin" />
                    Reenviar código em {countdown}s
                  </span>
                ) : (
                  'Reenviar código'
                )}
              </button>
            </form>
          )}

          {step === 'success' && (
            <div className="text-center py-8 animate-scaleIn">
              <div className="relative mx-auto mb-6 w-20 h-20">
                <div className="absolute inset-0 bg-neon-green/30 rounded-full blur-2xl animate-pulse" />
                <div className="relative w-20 h-20 bg-gradient-to-br from-neon-green to-neon-greenDark rounded-full flex items-center justify-center shadow-2xl shadow-neon-green/50 animate-bounce-slow">
                  <Check className="w-12 h-12 text-black animate-scaleIn" />
                </div>
                <div className="absolute inset-0 border-4 border-neon-green/30 rounded-full animate-ping" />
              </div>
              <p className="text-white text-xl font-semibold mb-2 animate-fadeInUp">Email verificado com sucesso!</p>
              <p className="text-gray-400 text-sm animate-fadeInUp" style={{ animationDelay: '0.1s' }}>Você será redirecionado para o WhatsApp...</p>
              <div className="flex justify-center gap-1 mt-4">
                <div className="w-2 h-2 bg-neon-green rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                <div className="w-2 h-2 bg-neon-green rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                <div className="w-2 h-2 bg-neon-green rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
