import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Get movies with release dates that have passed
    const today = new Date().toISOString().split("T")[0];
    
    const { data: moviesToUpdate, error: fetchError } = await supabase
      .from("movies")
      .select("id, title")
      .eq("is_available", false)
      .lte("release_date", today);

    if (fetchError) {
      console.error("Error fetching movies:", fetchError);
      throw fetchError;
    }

    if (moviesToUpdate && moviesToUpdate.length > 0) {
      const { error: updateError } = await supabase
        .from("movies")
        .update({ is_available: true })
        .in("id", moviesToUpdate.map(m => m.id));

      if (updateError) {
        console.error("Error updating movies:", updateError);
        throw updateError;
      }

      console.log(`Updated ${moviesToUpdate.length} movies to available:`, moviesToUpdate.map(m => m.title));
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        updated: moviesToUpdate?.length || 0,
        movies: moviesToUpdate?.map(m => m.title) || []
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Error in update-availability:", message);
    return new Response(
      JSON.stringify({ error: message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
