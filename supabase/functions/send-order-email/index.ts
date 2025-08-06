import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface OrderEmailRequest {
  customerName: string;
  customerEmail: string;
  planName: string;
  planPrice: string;
  planDescription: string;
  planFeatures: string[];
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const apiKey = Deno.env.get("RESEND_API_KEY");
    if (!apiKey) {
      throw new Error("RESEND_API_KEY environment variable is not set");
    }

    const resend = new Resend(apiKey);

    const { customerName, customerEmail, planName, planPrice, planDescription, planFeatures }: OrderEmailRequest = await req.json();

    console.log("Sending order email for:", { customerName, customerEmail, planName });

    // Send order email to CVPro team
    const orderEmailResponse = await resend.emails.send({
      from: "CVPro Orders <onboarding@resend.dev>",
      to: ["snj.khan98@gmail.com"],
      subject: `CVPro Order - ${planName}`,
      html: `
        <h2>New CVPro Order</h2>
        <h3>Order Details:</h3>
        <ul>
          <li><strong>Plan:</strong> ${planName}</li>
          <li><strong>Price:</strong> ${planPrice}</li>
          <li><strong>Description:</strong> ${planDescription}</li>
        </ul>
        
        <h3>Customer Information:</h3>
        <ul>
          <li><strong>Name:</strong> ${customerName}</li>
          <li><strong>Email:</strong> ${customerEmail}</li>
        </ul>
        
        <h3>Features Included:</h3>
        <ul>
          ${planFeatures.map(feature => `<li>${feature}</li>`).join('')}
        </ul>
        
        <p><strong>Action Required:</strong> Please process this order and send payment instructions to the customer.</p>
      `,
    });

    // Send confirmation email to customer (only if customer provided a real email)
    if (customerEmail !== 'Please provide your email') {
      const confirmationEmailResponse = await resend.emails.send({
        from: "CVPro Team <onboarding@resend.dev>",
        to: [customerEmail],
        subject: `Order Confirmation - ${planName}`,
        html: `
          <h2>Thank you for your CVPro order!</h2>
          <p>Dear ${customerName},</p>
          
          <p>We have received your order for the <strong>${planName}</strong> package. Our team will review your request and send you payment instructions shortly.</p>
          
          <h3>Your Order Details:</h3>
          <ul>
            <li><strong>Package:</strong> ${planName}</li>
            <li><strong>Price:</strong> ${planPrice}</li>
            <li><strong>Description:</strong> ${planDescription}</li>
          </ul>
          
          <h3>What's Included:</h3>
          <ul>
            ${planFeatures.map(feature => `<li>${feature}</li>`).join('')}
          </ul>
          
          <p>You will receive payment instructions and next steps within 24 hours.</p>
          
          <p>Best regards,<br>The CVPro Team</p>
        `,
      });
      console.log("Confirmation email sent successfully:", confirmationEmailResponse);
    }

    console.log("Order email sent successfully:", orderEmailResponse);

    return new Response(JSON.stringify({ 
      success: true, 
      orderEmailId: orderEmailResponse.data?.id
    }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        ...corsHeaders,
      },
    });
  } catch (error: any) {
    console.error("Error in send-order-email function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);