import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface RequestBody {
  email: string;
  code: string;
  leadId: string;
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

    if (!supabaseUrl || !supabaseServiceKey) {
      throw new Error("Missing Supabase configuration");
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey);
    const body: RequestBody = await req.json();
    const { email, code, leadId } = body;

    if (!email || !code || !leadId) {
      return new Response(
        JSON.stringify({ error: "Email, code, and leadId are required" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Find valid verification code
    const { data: verifications, error: findError } = await supabase
      .from("email_verifications")
      .select("*")
      .eq("email", email)
      .eq("code", code)
      .eq("verified", false)
      .gt("expires_at", new Date().toISOString())
      .order("created_at", { ascending: false })
      .limit(1);

    if (findError) {
      console.error("Database query error:", findError);
      throw new Error("Failed to verify code");
    }

    if (!verifications || verifications.length === 0) {
      // Check if code exists but is expired or already used
      const { data: expiredCodes } = await supabase
        .from("email_verifications")
        .select("*")
        .eq("email", email)
        .eq("code", code)
        .order("created_at", { ascending: false })
        .limit(1);

      if (expiredCodes && expiredCodes.length > 0) {
        const expiredCode = expiredCodes[0];
        if (expiredCode.verified) {
          return new Response(
            JSON.stringify({ error: "This code has already been used" }),
            {
              status: 400,
              headers: { ...corsHeaders, "Content-Type": "application/json" },
            }
          );
        } else if (new Date(expiredCode.expires_at) < new Date()) {
          return new Response(
            JSON.stringify({ error: "Verification code has expired. Please request a new code." }),
            {
              status: 400,
              headers: { ...corsHeaders, "Content-Type": "application/json" },
            }
          );
        }
      }

      return new Response(
        JSON.stringify({ error: "Invalid verification code" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const verification = verifications[0];

    // Check attempt limit
    if (verification.attempts >= 3) {
      return new Response(
        JSON.stringify({ error: "Too many failed attempts. Please request a new code." }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Mark verification as used
    const { error: updateVerificationError } = await supabase
      .from("email_verifications")
      .update({ verified: true })
      .eq("id", verification.id);

    if (updateVerificationError) {
      console.error("Failed to update verification:", updateVerificationError);
      throw new Error("Failed to update verification status");
    }

    // Update lead as verified
    const { error: updateLeadError } = await supabase
      .from("leads")
      .update({
        verified: true,
        verified_at: new Date().toISOString(),
      })
      .eq("id", leadId);

    if (updateLeadError) {
      console.error("Failed to update lead:", updateLeadError);
      throw new Error("Failed to update lead status");
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: "Email verified successfully",
      }),
      {
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.error("Error verifying code:", error);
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