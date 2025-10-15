const CONVERSION_API_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/fb-conversion-api`;

interface UserData {
  fbc?: string;
  fbp?: string;
  em?: string;
  ph?: string;
  fn?: string;
  external_id?: string;
}

const getCookie = (name: string): string | undefined => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(';').shift();
  return undefined;
};

const hashString = async (value: string): Promise<string> => {
  const encoder = new TextEncoder();
  const data = encoder.encode(value.toLowerCase().trim());
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
};

const getUserData = async (leadData?: {
  email?: string;
  phone?: string;
  name?: string;
  leadId?: string;
}): Promise<UserData> => {
  const userData: UserData = {
    fbc: getCookie('_fbc'),
    fbp: getCookie('_fbp'),
  };

  if (leadData) {
    if (leadData.email) {
      userData.em = await hashString(leadData.email);
    }
    if (leadData.phone) {
      const cleanPhone = leadData.phone.replace(/\D/g, '');
      userData.ph = await hashString(cleanPhone);
    }
    if (leadData.name) {
      userData.fn = await hashString(leadData.name.split(' ')[0]);
    }
    if (leadData.leadId) {
      userData.external_id = leadData.leadId;
    }
  }

  return userData;
};

export const sendConversionEvent = async (
  eventName: string,
  customData?: Record<string, unknown>,
  leadData?: {
    email?: string;
    phone?: string;
    name?: string;
    leadId?: string;
  }
) => {
  try {
    const userData = await getUserData(leadData);

    await fetch(CONVERSION_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
      },
      body: JSON.stringify({
        event_name: eventName,
        event_source_url: window.location.href,
        user_data: userData,
        custom_data: customData,
      }),
    });
  } catch (error) {
    console.error('Failed to send conversion event:', error);
  }
};
