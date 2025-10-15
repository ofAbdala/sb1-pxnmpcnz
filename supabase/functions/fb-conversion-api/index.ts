import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface ConversionEvent {
  event_name: string;
  event_time: number;
  action_source: string;
  event_source_url: string;
  user_data: {
    client_ip_address?: string;
    client_user_agent?: string;
    fbc?: string;
    fbp?: string;
    em?: string;
    ph?: string;
    fn?: string;
    ln?: string;
    external_id?: string;
  };
  custom_data?: Record<string, unknown>;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const pixelId = Deno.env.get("FB_PIXEL_ID") || "1284941350050551";
    const accessToken = Deno.env.get("FB_ACCESS_TOKEN");

    if (!accessToken) {
      throw new Error("FB_ACCESS_TOKEN not configured");
    }

    const body = await req.json();
    const {
      event_name,
      event_source_url,
      custom_data,
      user_data = {},
    } = body;

    const clientIp = req.headers.get("x-forwarded-for")?.split(",")[0] ||
                     req.headers.get("x-real-ip");
    const userAgent = req.headers.get("user-agent");

    const event: ConversionEvent = {
      event_name,
      event_time: Math.floor(Date.now() / 1000),
      action_source: "website",
      event_source_url,
      user_data: {
        client_ip_address: clientIp || user_data.client_ip_address,
        client_user_agent: userAgent || user_data.client_user_agent,
        fbc: user_data.fbc,
        fbp: user_data.fbp,
        em: user_data.em,
        ph: user_data.ph,
        fn: user_data.fn,
        ln: user_data.ln,
        external_id: user_data.external_id,
      },
      custom_data,
    };

    console.log(`[FB Conversion API] Sending event: ${event_name}`, {
      user_data_fields: Object.keys(event.user_data).filter(k => event.user_data[k as keyof typeof event.user_data]),
      custom_data: custom_data ? Object.keys(custom_data) : [],
    });

    const apiUrl = `https://graph.facebook.com/v18.0/${pixelId}/events`;

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        data: [event],
        access_token: accessToken,
      }),
    });

    const result = await response.json();

    return new Response(
      JSON.stringify({
        success: true,
        result,
      }),
      {
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.error("Error tracking event:", error);
    return new Response(
      JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});
