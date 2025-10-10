// DSA-POWERED E-COMMERCE BACKEND - PLACE ORDER FUNCTION
// This edge function implements core DSA concepts:
// 1. Manual Hash Table for O(1) order storage and retrieval
// 2. Self-balancing AVL Tree for efficient price-based sorting

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

// ============================================================================
// HASH TABLE IMPLEMENTATION
// ============================================================================

/**
 * Class: ManualHashTable
 * Purpose: Store orders with O(1) average-case insertion and lookup
 * Implementation: Uses modular arithmetic hashing with separate chaining for collision handling
 * 
 * Key Concepts:
 * - Hashing Function: Converts order ID to array index using modulo operation
 * - Collision Handling: Separate chaining with arrays (could also use linked lists)
 * - Load Factor: Not implemented in this basic version, but important for production
 */
class ManualHashTable {
  private size: number;
  private buckets: Array<Array<{ key: string; value: any }>>;
  
  constructor(size = 100) {
    // Initialize hash table with specified number of buckets
    this.size = size;
    this.buckets = new Array(size).fill(null).map(() => []);
    console.log(`[HASH TABLE] Initialized with ${size} buckets`);
  }

  /**
   * Function: hash
   * Purpose: Convert a string key into a bucket index
   * Time Complexity: O(n) where n is the length of the key
   * 
   * Steps:
   * 1. Iterate through each character in the key
   * 2. Accumulate hash value using polynomial rolling hash (base 31)
   * 3. Apply modulo to map to valid bucket index
   */
  private hash(key: string): number {
    let hashValue = 0;
    const prime = 31; // Common prime number for hashing
    
    // Polynomial rolling hash: hash = (hash * prime + charCode) % size
    for (let i = 0; i < key.length; i++) {
      hashValue = (hashValue * prime + key.charCodeAt(i)) % this.size;
    }
    
    console.log(`[HASH FUNCTION] Key "${key}" -> Hash ${hashValue}`);
    return hashValue;
  }

  /**
   * Function: insert
   * Purpose: Add a new order to the hash table
   * Time Complexity: O(1) average case, O(n) worst case if many collisions
   * 
   * Steps:
   * 1. Compute hash index from order ID
   * 2. Check if bucket already contains an order with this ID (handle updates)
   * 3. If collision occurs, add to the bucket's chain
   */
  insert(key: string, value: any): void {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    
    // Check if key already exists (for updates)
    const existingIndex = bucket.findIndex(item => item.key === key);
    if (existingIndex !== -1) {
      // Update existing entry
      bucket[existingIndex].value = value;
      console.log(`[HASH TABLE - INSERT] Updated existing entry at bucket ${index}`);
    } else {
      // Insert new entry (collision handling via chaining)
      bucket.push({ key, value });
      console.log(`[HASH TABLE - INSERT] Added to bucket ${index} (chain length: ${bucket.length})`);
      if (bucket.length > 1) {
        console.log(`[COLLISION DETECTED] Bucket ${index} now has ${bucket.length} items`);
      }
    }
  }

  /**
   * Function: search
   * Purpose: Retrieve an order by its ID
   * Time Complexity: O(1) average case, O(n) worst case with collisions
   * 
   * Steps:
   * 1. Compute hash index
   * 2. Search through the bucket's chain for matching key
   */
  search(key: string): any | null {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    
    console.log(`[HASH TABLE - SEARCH] Looking in bucket ${index} (chain length: ${bucket.length})`);
    
    // Linear search through the chain
    const item = bucket.find(item => item.key === key);
    return item ? item.value : null;
  }

  /**
   * Function: delete (optional but good for completeness)
   * Purpose: Remove an order from the hash table
   * Time Complexity: O(1) average case
   */
  delete(key: string): boolean {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    
    const itemIndex = bucket.findIndex(item => item.key === key);
    if (itemIndex !== -1) {
      bucket.splice(itemIndex, 1);
      console.log(`[HASH TABLE - DELETE] Removed from bucket ${index}`);
      return true;
    }
    return false;
  }

  // Debug method to visualize hash table state
  getStats(): any {
    const stats = {
      totalBuckets: this.size,
      occupiedBuckets: this.buckets.filter(b => b.length > 0).length,
      collisions: this.buckets.filter(b => b.length > 1).length,
      maxChainLength: Math.max(...this.buckets.map(b => b.length)),
    };
    console.log("[HASH TABLE STATS]", stats);
    return stats;
  }
}

// ============================================================================
// AVL TREE IMPLEMENTATION
// ============================================================================

/**
 * Class: AVLNode
 * Purpose: Represents a single node in the AVL tree
 * Structure: Contains price, list of orders at that price, height, and child pointers
 */
class AVLNode {
  price: number;
  orders: Array<any>;
  height: number;
  left: AVLNode | null;
  right: AVLNode | null;

  constructor(price: number, order: any) {
    this.price = price;
    this.orders = [order]; // Multiple orders can have same price
    this.height = 1; // New node starts at height 1
    this.left = null;
    this.right = null;
  }
}

/**
 * Class: AVLTree
 * Purpose: Self-balancing binary search tree for efficient price-based sorting
 * Time Complexity: O(log n) for insertion, search, and deletion
 * 
 * Key Concepts:
 * - Balance Factor: height(left) - height(right), must be in range [-1, 1]
 * - Rotations: LL, RR, LR, RL to maintain balance
 * - Inorder Traversal: Visits nodes in sorted order (ascending)
 * - Reverse Inorder: Visits nodes in descending order (for top K highest prices)
 */
class AVLTree {
  root: AVLNode | null;

  constructor() {
    this.root = null;
    console.log("[AVL TREE] Initialized empty tree");
  }

  /**
   * Function: getHeight
   * Purpose: Safely get the height of a node (handles null)
   * Time Complexity: O(1)
   */
  private getHeight(node: AVLNode | null): number {
    return node ? node.height : 0;
  }

  /**
   * Function: getBalanceFactor
   * Purpose: Calculate balance factor to detect unbalanced conditions
   * Balance Factor = height(left subtree) - height(right subtree)
   * Time Complexity: O(1)
   * 
   * Values:
   * - BF > 1: Left-heavy (needs right rotation or LR rotation)
   * - BF < -1: Right-heavy (needs left rotation or RL rotation)
   * - BF in [-1, 1]: Balanced
   */
  private getBalanceFactor(node: AVLNode | null): number {
    return node ? this.getHeight(node.left) - this.getHeight(node.right) : 0;
  }

  /**
   * Function: rightRotate
   * Purpose: Perform LL rotation (right rotation) to fix left-heavy imbalance
   * Time Complexity: O(1)
   * 
   * Visualization:
   *       y                    x
   *      / \                  / \
   *     x   C    ------>     A   y
   *    / \                      / \
   *   A   B                    B   C
   */
  private rightRotate(y: AVLNode): AVLNode {
    console.log(`[AVL ROTATION] Performing RIGHT rotation at node with price ${y.price}`);
    
    const x = y.left!;
    const B = x.right;

    // Perform rotation
    x.right = y;
    y.left = B;

    // Update heights (bottom-up)
    y.height = Math.max(this.getHeight(y.left), this.getHeight(y.right)) + 1;
    x.height = Math.max(this.getHeight(x.left), this.getHeight(x.right)) + 1;

    return x; // New root of subtree
  }

  /**
   * Function: leftRotate
   * Purpose: Perform RR rotation (left rotation) to fix right-heavy imbalance
   * Time Complexity: O(1)
   * 
   * Visualization:
   *     x                      y
   *    / \                    / \
   *   A   y      ------>     x   C
   *      / \                / \
   *     B   C              A   B
   */
  private leftRotate(x: AVLNode): AVLNode {
    console.log(`[AVL ROTATION] Performing LEFT rotation at node with price ${x.price}`);
    
    const y = x.right!;
    const B = y.left;

    // Perform rotation
    y.left = x;
    x.right = B;

    // Update heights
    x.height = Math.max(this.getHeight(x.left), this.getHeight(x.right)) + 1;
    y.height = Math.max(this.getHeight(y.left), this.getHeight(y.right)) + 1;

    return y; // New root of subtree
  }

  /**
   * Function: insert
   * Purpose: Insert a new order into the AVL tree while maintaining balance
   * Time Complexity: O(log n)
   * 
   * Steps:
   * 1. Perform standard BST insertion (recursive)
   * 2. Update height of ancestor nodes
   * 3. Check balance factor
   * 4. Apply appropriate rotation if unbalanced:
   *    - Left-Left (LL): Single right rotation
   *    - Right-Right (RR): Single left rotation
   *    - Left-Right (LR): Left rotation on left child, then right rotation
   *    - Right-Left (RL): Right rotation on right child, then left rotation
   */
  insert(order: any): void {
    console.log(`[AVL TREE - INSERT] Inserting order ${order.id} with price $${order.totalPrice}`);
    this.root = this.insertNode(this.root, order);
  }

  private insertNode(node: AVLNode | null, order: any): AVLNode {
    // Step 1: Standard BST insertion
    if (node === null) {
      console.log(`[AVL INSERT] Creating new node for price $${order.totalPrice}`);
      return new AVLNode(order.totalPrice, order);
    }

    if (order.totalPrice < node.price) {
      node.left = this.insertNode(node.left, order);
    } else if (order.totalPrice > node.price) {
      node.right = this.insertNode(node.right, order);
    } else {
      // Same price - add to orders list
      node.orders.push(order);
      console.log(`[AVL INSERT] Added order to existing price node ($${order.totalPrice})`);
      return node;
    }

    // Step 2: Update height of this ancestor node
    node.height = 1 + Math.max(this.getHeight(node.left), this.getHeight(node.right));

    // Step 3: Get balance factor to check if node became unbalanced
    const balance = this.getBalanceFactor(node);
    console.log(`[AVL BALANCE CHECK] Node price $${node.price}, Balance Factor: ${balance}`);

    // Step 4: Apply rotations if unbalanced
    
    // Left-Left Case (LL): Right rotation
    if (balance > 1 && order.totalPrice < node.left!.price) {
      console.log("[AVL REBALANCE] LL case detected - performing right rotation");
      return this.rightRotate(node);
    }

    // Right-Right Case (RR): Left rotation
    if (balance < -1 && order.totalPrice > node.right!.price) {
      console.log("[AVL REBALANCE] RR case detected - performing left rotation");
      return this.leftRotate(node);
    }

    // Left-Right Case (LR): Left rotation on left child, then right rotation
    if (balance > 1 && order.totalPrice > node.left!.price) {
      console.log("[AVL REBALANCE] LR case detected - performing LR rotation");
      node.left = this.leftRotate(node.left!);
      return this.rightRotate(node);
    }

    // Right-Left Case (RL): Right rotation on right child, then left rotation
    if (balance < -1 && order.totalPrice < node.right!.price) {
      console.log("[AVL REBALANCE] RL case detected - performing RL rotation");
      node.right = this.rightRotate(node.right!);
      return this.leftRotate(node);
    }

    // Return unchanged node if balanced
    return node;
  }

  /**
   * Function: getTopKOrders
   * Purpose: Retrieve the top K highest-priced orders
   * Time Complexity: O(k + log n) where k is the number of orders to retrieve
   * 
   * Approach: Reverse inorder traversal (right-root-left)
   * - Visit right subtree first (highest prices)
   * - Then visit root
   * - Then visit left subtree
   * 
   * This gives us orders in descending price order
   */
  getTopKOrders(k: number): Array<any> {
    const result: Array<any> = [];
    console.log(`[AVL TRAVERSAL] Starting reverse inorder to get top ${k} orders`);
    this.reverseInorder(this.root, k, result);
    return result;
  }

  /**
   * Helper function for reverse inorder traversal
   * Recursively visits: Right -> Root -> Left
   */
  private reverseInorder(node: AVLNode | null, k: number, result: Array<any>): void {
    if (node === null || result.length >= k) {
      return; // Stop if we've collected enough orders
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

// ============================================================================
// IN-MEMORY STORAGE (simulating a database)
// ============================================================================
let orderHashTable: ManualHashTable;
let orderAVLTree: AVLTree;

// Initialize data structures
function initializeDataStructures() {
  if (!orderHashTable) {
    orderHashTable = new ManualHashTable(100);
    orderAVLTree = new AVLTree();
  }
}

// CORS headers for web app access
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// ============================================================================
// MAIN HANDLER
// ============================================================================
serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { userId, items, totalPrice } = await req.json();

    // Generate unique order ID
    const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    const order = {
      id: orderId,
      userId,
      items,
      totalPrice,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    console.log("\n" + "=".repeat(80));
    console.log("NEW ORDER PLACEMENT");
    console.log("=".repeat(80));
    console.log(`Order ID: ${orderId}`);
    console.log(`User ID: ${userId}`);
    console.log(`Total Price: $${totalPrice}`);
    console.log(`Items: ${items.length}`);

    // Initialize data structures if needed
    initializeDataStructures();

    // Store in Hash Table (O(1) insertion)
    console.log("\n--- HASH TABLE OPERATION ---");
    orderHashTable.insert(orderId, order);
    orderHashTable.getStats();

    // Store in AVL Tree (O(log n) insertion with auto-balancing)
    console.log("\n--- AVL TREE OPERATION ---");
    orderAVLTree.insert(order);

    console.log("=".repeat(80) + "\n");

    return new Response(
      JSON.stringify({ 
        success: true, 
        order,
        message: "Order stored in Hash Table (O(1)) and AVL Tree (O(log n))"
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );
  } catch (error) {
    console.error("Error placing order:", error);
    return new Response(
      JSON.stringify({ success: false, error: error instanceof Error ? error.message : 'Unknown error' }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      }
    );
  }
});
