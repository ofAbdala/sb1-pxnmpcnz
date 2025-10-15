import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const trackPageVisit = async (sessionId: string) => {
  const deviceType = window.innerWidth < 768 ? 'mobile' : window.innerWidth < 1024 ? 'tablet' : 'desktop';

  await supabase.from('page_visits').insert({
    session_id: sessionId,
    device_type: deviceType,
    user_agent: navigator.userAgent,
    referrer: document.referrer || 'direct',
  });
};

export const trackCtaClick = async (sessionId: string, location: string, context: string) => {
  await supabase.from('cta_clicks').insert({
    session_id: sessionId,
    cta_location: location,
    cta_context: context,
  });
};

export const createLead = async (data: {
  sessionId: string;
  name: string;
  email: string;
  phone: string;
  ctaLocation: string;
}) => {
  const { data: lead, error } = await supabase
    .from('leads')
    .insert({
      session_id: data.sessionId,
      name: data.name,
      email: data.email,
      phone: data.phone,
      cta_location: data.ctaLocation,
    })
    .select()
    .single();

  if (error) throw error;
  return lead;
};

export const updateLeadWhatsAppRedirect = async (leadId: string) => {
  const { error } = await supabase
    .from('leads')
    .update({
      whatsapp_redirect: true,
      whatsapp_redirect_at: new Date().toISOString(),
    })
    .eq('id', leadId);

  if (error) throw error;
};

export const checkLeadExists = async (email: string) => {
  const { data, error } = await supabase
    .from('leads')
    .select('id, verified')
    .eq('email', email)
    .maybeSingle();

  if (error) throw error;
  return data;
};
