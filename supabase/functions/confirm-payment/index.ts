import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    console.log("Confirm payment function called");

    // Create Supabase client with service role for database operations
    const supabaseService = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
      { auth: { persistSession: false } }
    );

    const { orderId } = await req.json();
    console.log("Processing payment confirmation for order:", orderId);

    // Update order status to paid
    const { data: order, error } = await supabaseService
      .from("orders")
      .update({ 
        status: "paid",
        updated_at: new Date().toISOString()
      })
      .eq("id", orderId)
      .select()
      .single();

    if (error) {
      console.error("Database error:", error);
      throw error;
    }

    console.log("Order updated successfully:", order);

    // Call N8N webhook for CV enhancement
    if (order && !order.n8n_webhook_called) {
      console.log("Calling N8N webhook for CV enhancement");
      
      const webhookData = {
        orderId: order.id,
        email: order.email || "guest@example.com",
        name: order.name || "Guest User",
        planName: order.plan_name,
        amount: order.amount
      };

      const webhookUrl = "https://sanj98sa.app.n8n.cloud/webhook/cvpro/enhance";
      
      try {
        const webhookResponse = await fetch(webhookUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(webhookData)
        });

        if (webhookResponse.ok) {
          console.log("N8N webhook called successfully");
          
          // Mark webhook as called
          await supabaseService
            .from("orders")
            .update({ n8n_webhook_called: true })
            .eq("id", orderId);
        } else {
          console.error("N8N webhook failed:", await webhookResponse.text());
        }
      } catch (webhookError) {
        console.error("Error calling N8N webhook:", webhookError);
      }
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        order,
        message: "Payment confirmed and CV enhancement initiated" 
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      }
    );
  } catch (error) {
    console.error("Error in confirm-payment function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 500,
      }
    );
  }
});