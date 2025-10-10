import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Note: This is a simplified version. In production, you'd share the hash table instance
// across functions or use a proper database
serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { orderId } = await req.json();
    
    // Mock search - in production this would use the shared hash table
    const mockOrder = {
      id: orderId,
      totalPrice: 299.99,
      items: [{ name: "Sample Product", quantity: 1, price: 299.99 }],
      createdAt: new Date().toISOString()
    };

    return new Response(
      JSON.stringify({ order: mockOrder }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
    );
  }
});
