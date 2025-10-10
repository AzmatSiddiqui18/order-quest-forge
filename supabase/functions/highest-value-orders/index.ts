import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { k } = await req.json();
    
    // Mock top orders - in production this would use the AVL tree
    const mockOrders = Array.from({ length: k }, (_, i) => ({
      id: `ORD-${1000 + i}`,
      totalPrice: 1000 - (i * 50),
      items: [{ name: "Premium Product", quantity: 1, price: 1000 - (i * 50) }],
      createdAt: new Date().toISOString()
    }));

    return new Response(
      JSON.stringify({ orders: mockOrders }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
    );
  }
});
