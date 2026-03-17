import { serve } from "https/deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https/esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin"*",
  "Access-Control-Allow-Headers"authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers});
  }

  try {
    // Verify this is being called by the cron scheduler (optional security check)
    const authHeader = req.headers.get("Authorization");
    const cronSecret = Deno.env.get("CRON_SECRET");
    
    // If CRON_SECRET is set, verify it
    if (cronSecret) {
      const providedSecret = authHeader?.replace("Bearer ", "");
      if (providedSecret !== cronSecret) {
        return new Response(
          JSON.stringify({ errorUnauthorized" }),
          { headers{ ...corsHeaders, "Content-Type"application/json" }, status}
        );
      }
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Call the database function to process weekly leagues
    const { data, error } = await supabase.rpc("process_weekly_leagues");

    if (error) {
      console.error("Error processing weekly leagues, error);
      return new Response(
        JSON.stringify({ errormessage }),
        { headers{ ...corsHeaders, "Content-Type"application/json" }, status}
      );
    }

    return new Response(
      JSON.stringify({ 
        success, 
        messageWeekly league reset completed successfully",
        timestampDate().toISOString()
      }),
      { headers{ ...corsHeaders, "Content-Type"application/json" }, status}
    );
  } catch (error) {
    console.error("Error, error);
    return new Response(
      JSON.stringify({ errorInternal server error" }),
      { headers{ ...corsHeaders, "Content-Type"application/json" }, status}
    );
  }
});
