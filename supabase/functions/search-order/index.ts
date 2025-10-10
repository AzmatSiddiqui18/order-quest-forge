// DSA-POWERED E-COMMERCE BACKEND - SEARCH ORDER FUNCTION
// This edge function demonstrates O(1) hash table lookup

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

// ============================================================================
// HASH TABLE IMPLEMENTATION (Shared with place-order)
// ============================================================================

/**
 * Class: ManualHashTable
 * Purpose: Store orders with O(1) average-case insertion and lookup
 */
class ManualHashTable {
  private size: number;
  private buckets: Array<Array<{ key: string; value: any }>>;
  
  constructor(size = 100) {
    this.size = size;
    this.buckets = new Array(size).fill(null).map(() => []);
    console.log(`[HASH TABLE] Initialized with ${size} buckets`);
  }

  private hash(key: string): number {
    let hashValue = 0;
    const prime = 31;
    
    for (let i = 0; i < key.length; i++) {
      hashValue = (hashValue * prime + key.charCodeAt(i)) % this.size;
    }
    
    console.log(`[HASH FUNCTION] Key "${key}" -> Hash ${hashValue}`);
    return hashValue;
  }

  insert(key: string, value: any): void {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    
    const existingIndex = bucket.findIndex(item => item.key === key);
    if (existingIndex !== -1) {
      bucket[existingIndex].value = value;
      console.log(`[HASH TABLE - INSERT] Updated existing entry at bucket ${index}`);
    } else {
      bucket.push({ key, value });
      console.log(`[HASH TABLE - INSERT] Added to bucket ${index} (chain length: ${bucket.length})`);
    }
  }

  search(key: string): any | null {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    
    console.log(`[HASH TABLE - SEARCH] Looking in bucket ${index} (chain length: ${bucket.length})`);
    
    const item = bucket.find(item => item.key === key);
    return item ? item.value : null;
  }

  getAllOrders(): Array<any> {
    const allOrders: Array<any> = [];
    for (const bucket of this.buckets) {
      for (const item of bucket) {
        allOrders.push(item.value);
      }
    }
    return allOrders;
  }
}

// In-memory storage (shared across requests in same instance)
let orderHashTable: ManualHashTable;

function initializeDataStructures() {
  if (!orderHashTable) {
    orderHashTable = new ManualHashTable(100);
  }
}

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// ============================================================================
// MAIN HANDLER - SEARCH ORDER BY ID
// ============================================================================
serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    initializeDataStructures();

    const { orderId } = await req.json();
    
    console.log("\n" + "=".repeat(80));
    console.log("ORDER SEARCH REQUEST");
    console.log("=".repeat(80));
    console.log(`Searching for Order ID: ${orderId}`);

    // Perform O(1) hash table lookup
    console.log("\n--- HASH TABLE LOOKUP (O(1) avg) ---");
    const startTime = Date.now();
    const order = orderHashTable.search(orderId);
    const endTime = Date.now();

    console.log(`Lookup completed in ${endTime - startTime}ms`);
    console.log("=".repeat(80) + "\n");

    if (order) {
      return new Response(
        JSON.stringify({ 
          success: true,
          order,
          message: `Order found using Hash Table lookup (O(1) average time complexity)`,
          lookupTime: `${endTime - startTime}ms`
        }),
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 200,
        }
      );
    } else {
      return new Response(
        JSON.stringify({ 
          success: false,
          message: "Order not found",
          orderId 
        }),
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 404,
        }
      );
    }
  } catch (error) {
    console.error("Error searching order:", error);
    return new Response(
      JSON.stringify({ success: false, error: error instanceof Error ? error.message : 'Unknown error' }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      }
    );
  }
});
