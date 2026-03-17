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
    const { adminKey } = await req.json();
    const storedAdminKey = Deno.env.get("ADMIN_KEY");

    if (!storedAdminKey) {
      return new Response(
        JSON.stringify({ valid, errorAdmin key not configured" }),
        { headers{ ...corsHeaders, "Content-Type"application/json" }, status}
      );
    }

    if (adminKey !== storedAdminKey) {
      return new Response(
        JSON.stringify({ valid, errorInvalid admin key" }),
        { headers{ ...corsHeaders, "Content-Type"application/json" }, status}
      );
    }

    // Get user from auth header
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return new Response(
        JSON.stringify({ valid, errorNot authenticated" }),
        { headers{ ...corsHeaders, "Content-Type"application/json" }, status}
      );
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Verify the JWT
    const token = authHeader.replace("Bearer ", "");
    const { data{ user }, error} = await supabase.auth.getUser(token);

    if (authError || !user) {
      return new Response(
        JSON.stringify({ valid, errorInvalid token" }),
        { headers{ ...corsHeaders, "Content-Type"application/json" }, status}
      );
    }

    // Check if user already has admin role
    const { data} = await supabase
      .from("user_roles")
      .select("id")
      .eq("user_id", user.id)
      .eq("role", "admin")
      .maybeSingle();

    // If not admin, grant admin role
    if (!existingRole) {
      const { error} = await supabase
        .from("user_roles")
        .insert({ user_idid, roleadmin" });

      if (insertError) {
        console.error("Error granting admin role, insertError);
      }
    }

    return new Response(
      JSON.stringify({ valid, userIdid }),
      { headers{ ...corsHeaders, "Content-Type"application/json" }, status}
    );
  } catch (error) {
    console.error("Error, error);
    return new Response(
      JSON.stringify({ valid, errorInternal server error" }),
      { headers{ ...corsHeaders, "Content-Type"application/json" }, status}
    );
  }
});
