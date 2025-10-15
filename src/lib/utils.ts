export const generateSessionId = (): string => {
  const stored = sessionStorage.getItem('session_id');
  if (stored) return stored;

  const newId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  sessionStorage.setItem('session_id', newId);
  return newId;
};

export const openWhatsApp = (location: string, message: string) => {
  const phoneNumber = '5518997432219';
  const encodedMessage = encodeURIComponent(message);
  const url = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
  window.open(url, '_blank');
};
