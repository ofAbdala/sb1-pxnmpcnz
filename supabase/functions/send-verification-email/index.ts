import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface RequestBody {
  email: string;
  name: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const resendApiKey = Deno.env.get("RESEND_API_KEY");

    if (!supabaseUrl || !supabaseServiceKey) {
      throw new Error("Missing Supabase configuration");
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey);
    const body: RequestBody = await req.json();
    const { email, name } = body;

    if (!email || !name) {
      return new Response(
        JSON.stringify({ error: "Email and name are required" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return new Response(
        JSON.stringify({ error: "Invalid email format" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const clientIp = req.headers.get("x-forwarded-for")?.split(",")[0] ||
                     req.headers.get("x-real-ip") || "unknown";

    const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000).toISOString();
    const { data: recentAttempts, error: rateLimitError } = await supabase
      .from("email_verifications")
      .select("id")
      .eq("ip_address", clientIp)
      .gte("created_at", tenMinutesAgo);

    if (rateLimitError) {
      console.error("Rate limit check error:", rateLimitError);
    }

    if (recentAttempts && recentAttempts.length >= 3) {
      return new Response(
        JSON.stringify({
          error: "Too many requests. Please wait a few minutes before trying again."
        }),
        {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString();

    const { error: insertError } = await supabase
      .from("email_verifications")
      .insert({
        email,
        code,
        expires_at: expiresAt,
        ip_address: clientIp,
      });

    if (insertError) {
      console.error("Database insert error:", insertError);
      throw new Error("Failed to create verification code");
    }

    console.log(`=== VERIFICATION CODE FOR ${email} ===`);
    console.log(`Code: ${code}`);
    console.log(`Name: ${name}`);
    console.log(`Expires: ${expiresAt}`);
    console.log(`=====================================`);

    if (resendApiKey) {
      const emailResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Mentoria Dr. Leonardo <contato@drleonardoabdala.com>",
          to: [email],
          subject: "Seu Código de Verificação - Mentoria Emergências Pediátricas",
          html: `
            <!DOCTYPE html>
            <html>
              <head>
                <meta charset="utf-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
              </head>
              <body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #000000;">
                <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
                  <div style="background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%); border: 1px solid #00ff88; border-radius: 12px; padding: 40px; box-shadow: 0 0 40px rgba(0, 255, 136, 0.1);">
                    <h1 style="color: #00ff88; font-size: 28px; margin: 0 0 10px 0; font-weight: 700;">Código de Verificação</h1>
                    <p style="color: #ffffff; font-size: 16px; margin: 0 0 30px 0; line-height: 1.5;">Olá ${name},</p>
                    <p style="color: #cccccc; font-size: 14px; margin: 0 0 30px 0; line-height: 1.6;">Use o código abaixo para verificar seu email e continuar sua inscrição na Mentoria de Emergências Pediátricas do Dr. Leonardo:</p>
                    <div style="background-color: #000000; border: 2px solid #00ff88; border-radius: 8px; padding: 30px; text-align: center; margin: 0 0 30px 0;">
                      <div style="color: #00ff88; font-size: 42px; font-weight: 700; letter-spacing: 8px; font-family: 'Courier New', monospace;">${code}</div>
                    </div>
                    <p style="color: #999999; font-size: 13px; margin: 0 0 10px 0; line-height: 1.5;">Este código é válido por <strong style="color: #00ff88;">10 minutos</strong>.</p>
                    <p style="color: #999999; font-size: 13px; margin: 0; line-height: 1.5;">Se você não solicitou este código, pode ignorar este email com segurança.</p>
                    <hr style="border: none; border-top: 1px solid #333333; margin: 30px 0;">
                    <p style="color: #666666; font-size: 12px; margin: 0; line-height: 1.5; text-align: center;">Mentoria Emergências Pediátricas - Dr. Leonardo</p>
                  </div>
                </div>
              </body>
            </html>
          `,
        }),
      });

      if (!emailResponse.ok) {
        const errorData = await emailResponse.text();
        console.error("Resend API error:", errorData);
        console.log("Email sending failed, but code was saved to database");

        return new Response(
          JSON.stringify({
            success: true,
            message: "Verification code sent successfully",
            devMode: true,
            code: code,
            warning: "Email service unavailable - code provided for testing"
          }),
          {
            headers: {
              ...corsHeaders,
              "Content-Type": "application/json",
            },
          }
        );
      }
    } else {
      console.log("RESEND_API_KEY not configured - code saved to database only");
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: "Verification code sent successfully",
        devMode: !resendApiKey,
        code: !resendApiKey ? code : undefined,
      }),
      {
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.error("Error sending verification email:", error);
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
