// DSA-POWERED E-COMMERCE BACKEND - HIGHEST VALUE ORDERS FUNCTION
// This edge function demonstrates AVL Tree traversal for top K orders

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

// ============================================================================
// AVL TREE IMPLEMENTATION (Shared with place-order)
// ============================================================================

class AVLNode {
  price: number;
  orders: Array<any>;
  height: number;
  left: AVLNode | null;
  right: AVLNode | null;

  constructor(price: number, order: any) {
    this.price = price;
    this.orders = [order];
    this.height = 1;
    this.left = null;
    this.right = null;
  }
}

class AVLTree {
  root: AVLNode | null;

  constructor() {
    this.root = null;
    console.log("[AVL TREE] Initialized empty tree");
  }

  private getHeight(node: AVLNode | null): number {
    return node ? node.height : 0;
  }

  private getBalanceFactor(node: AVLNode | null): number {
    return node ? this.getHeight(node.left) - this.getHeight(node.right) : 0;
  }

  private rightRotate(y: AVLNode): AVLNode {
    const x = y.left!;
    const B = x.right;

    x.right = y;
    y.left = B;

    y.height = Math.max(this.getHeight(y.left), this.getHeight(y.right)) + 1;
    x.height = Math.max(this.getHeight(x.left), this.getHeight(x.right)) + 1;

    return x;
  }

  private leftRotate(x: AVLNode): AVLNode {
    const y = x.right!;
    const B = y.left;

    y.left = x;
    x.right = B;

    x.height = Math.max(this.getHeight(x.left), this.getHeight(x.right)) + 1;
    y.height = Math.max(this.getHeight(y.left), this.getHeight(y.right)) + 1;

    return y;
  }

  insert(order: any): void {
    console.log(`[AVL TREE - INSERT] Inserting order ${order.id} with price $${order.totalPrice}`);
    this.root = this.insertNode(this.root, order);
  }

  private insertNode(node: AVLNode | null, order: any): AVLNode {
    if (node === null) {
      return new AVLNode(order.totalPrice, order);
    }

    if (order.totalPrice < node.price) {
      node.left = this.insertNode(node.left, order);
    } else if (order.totalPrice > node.price) {
      node.right = this.insertNode(node.right, order);
    } else {
      node.orders.push(order);
      return node;
    }

    node.height = 1 + Math.max(this.getHeight(node.left), this.getHeight(node.right));

    const balance = this.getBalanceFactor(node);

    // Left-Left Case
    if (balance > 1 && order.totalPrice < node.left!.price) {
      return this.rightRotate(node);
    }

    // Right-Right Case
    if (balance < -1 && order.totalPrice > node.right!.price) {
      return this.leftRotate(node);
    }

    // Left-Right Case
    if (balance > 1 && order.totalPrice > node.left!.price) {
      node.left = this.leftRotate(node.left!);
      return this.rightRotate(node);
    }

    // Right-Left Case
    if (balance < -1 && order.totalPrice < node.right!.price) {
      node.right = this.rightRotate(node.right!);
      return this.leftRotate(node);
    }

    return node;
  }

  /**
   * Function: getTopKOrders
   * Purpose: Retrieve the top K highest-priced orders
   * Time Complexity: O(k + log n)
   * Approach: Reverse inorder traversal (right-root-left)
   */
  getTopKOrders(k: number): Array<any> {
    const result: Array<any> = [];
    console.log(`[AVL TRAVERSAL] Starting reverse inorder to get top ${k} orders`);
    this.reverseInorder(this.root, k, result);
    return result;
  }

  private reverseInorder(node: AVLNode | null, k: number, result: Array<any>): void {
    if (node === null || result.length >= k) {
      return;
    }

    // Visit right subtree first (higher prices)
    this.reverseInorder(node.right, k, result);

    // Process current node
    if (result.length < k) {
      console.log(`[AVL TRAVERSAL] Visiting node with price $${node.price} (${node.orders.length} order(s))`);
      for (const order of node.orders) {
        if (result.length < k) {
          result.push(order);
        }
      }
    }

    // Visit left subtree (lower prices)
    this.reverseInorder(node.left, k, result);
  }
}

// In-memory storage (shared across requests in same instance)
let orderAVLTree: AVLTree;

function initializeDataStructures() {
  if (!orderAVLTree) {
    orderAVLTree = new AVLTree();
  }
}

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// ============================================================================
// MAIN HANDLER - GET HIGHEST VALUE ORDERS
// ============================================================================
serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    initializeDataStructures();

    const url = new URL(req.url);
    const k = parseInt(url.searchParams.get('k') || '10', 10);
    
    console.log("\n" + "=".repeat(80));
    console.log("TOP K HIGHEST VALUE ORDERS REQUEST");
    console.log("=".repeat(80));
    console.log(`Fetching top ${k} highest-priced orders`);

    // Perform reverse inorder traversal on AVL Tree
    console.log("\n--- AVL TREE TRAVERSAL (O(k + log n)) ---");
    const startTime = Date.now();
    const topOrders = orderAVLTree.getTopKOrders(k);
    const endTime = Date.now();

    console.log(`Traversal completed in ${endTime - startTime}ms`);
    console.log(`Found ${topOrders.length} orders`);
    console.log("=".repeat(80) + "\n");

    return new Response(
      JSON.stringify({ 
        success: true,
        orders: topOrders,
        count: topOrders.length,
        message: `Top ${k} orders retrieved using AVL Tree reverse inorder traversal`,
        traversalTime: `${endTime - startTime}ms`,
        complexity: "O(k + log n)"
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );
  } catch (error) {
    console.error("Error fetching highest value orders:", error);
    return new Response(
      JSON.stringify({ success: false, error: error instanceof Error ? error.message : 'Unknown error' }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      }
    );
  }
});
