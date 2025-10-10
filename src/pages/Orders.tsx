import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Package, Search, TrendingUp } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

interface Order {
  id: string;
  totalPrice: number;
  items: Array<{ name: string; quantity: number; price: number }>;
  createdAt: string;
}

const Orders = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [searchId, setSearchId] = useState("");
  const [topK, setTopK] = useState(5);
  const [searchedOrder, setSearchedOrder] = useState<Order | null>(null);
  const [topOrders, setTopOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate("/auth");
    }
  }, [user, navigate]);

  const handleSearchOrder = async () => {
    if (!searchId.trim()) {
      toast.error("Please enter an order ID");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/search-order`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({ orderId: searchId }),
        }
      );

      const result = await response.json();
      if (result.order) {
        setSearchedOrder(result.order);
        toast.success("Order found! (Hash Table lookup in O(1))");
      } else {
        setSearchedOrder(null);
        toast.error("Order not found");
      }
    } catch (error) {
      toast.error("Failed to search order");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGetTopOrders = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/highest-value-orders`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({ k: topK }),
        }
      );

      const result = await response.json();
      if (result.orders) {
        setTopOrders(result.orders);
        toast.success(`Top ${topK} orders retrieved! (AVL Tree traversal in O(k log n))`);
      }
    } catch (error) {
      toast.error("Failed to fetch top orders");
    } finally {
      setIsLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen py-8 bg-background">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Order Management</h1>
          <p className="text-xl text-muted-foreground">
            Powered by Hash Tables & AVL Trees
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Search Order by ID (Hash Table) */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="h-5 w-5" />
                Search Order by ID
                <span className="text-sm font-normal text-muted-foreground ml-auto">
                  O(1) - Hash Table
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="searchId">Order ID</Label>
                  <Input
                    id="searchId"
                    placeholder="Enter order ID..."
                    value={searchId}
                    onChange={(e) => setSearchId(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearchOrder()}
                  />
                </div>
                <Button onClick={handleSearchOrder} disabled={isLoading} className="w-full">
                  <Search className="mr-2 h-4 w-4" />
                  Search Order
                </Button>
              </div>

              {searchedOrder && (
                <div className="mt-6 p-4 border rounded-lg bg-muted/30">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="font-semibold">Order #{searchedOrder.id}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(searchedOrder.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <p className="text-xl font-bold text-primary">
                      ${searchedOrder.totalPrice.toFixed(2)}
                    </p>
                  </div>
                  <div className="space-y-1">
                    {searchedOrder.items.map((item, idx) => (
                      <p key={idx} className="text-sm text-muted-foreground">
                        {item.name} × {item.quantity}
                      </p>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Top K Highest-Priced Orders (AVL Tree) */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Top Highest-Priced Orders
                <span className="text-sm font-normal text-muted-foreground ml-auto">
                  O(k log n) - AVL Tree
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="topK">Number of Orders (K)</Label>
                  <Input
                    id="topK"
                    type="number"
                    min="1"
                    max="20"
                    value={topK}
                    onChange={(e) => setTopK(parseInt(e.target.value) || 5)}
                  />
                </div>
                <Button onClick={handleGetTopOrders} disabled={isLoading} className="w-full">
                  <TrendingUp className="mr-2 h-4 w-4" />
                  Get Top Orders
                </Button>
              </div>

              {topOrders.length > 0 && (
                <div className="mt-6 space-y-3 max-h-[400px] overflow-y-auto">
                  {topOrders.map((order, idx) => (
                    <div key={order.id} className="p-4 border rounded-lg bg-muted/30">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="font-semibold">
                            #{idx + 1} - Order {order.id}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <p className="text-lg font-bold text-primary">
                          ${order.totalPrice.toFixed(2)}
                        </p>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {order.items.length} item(s)
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* DSA Info Section */}
        <Card>
          <CardHeader>
            <CardTitle>How It Works - Data Structures Explained</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold flex items-center gap-2 mb-2">
                <Package className="h-4 w-4" />
                Hash Table for Order Lookup
              </h3>
              <p className="text-sm text-muted-foreground">
                Orders are stored using a custom hash table with manual hashing function. Each order ID is
                hashed to an index, allowing <strong>O(1) constant-time lookup</strong>. Collisions are handled
                using separate chaining with linked lists.
              </p>
            </div>
            <div>
              <h3 className="font-semibold flex items-center gap-2 mb-2">
                <TrendingUp className="h-4 w-4" />
                AVL Tree for Price Sorting
              </h3>
              <p className="text-sm text-muted-foreground">
                Orders are also inserted into a self-balancing AVL Tree sorted by price. This allows efficient
                retrieval of the top K highest-priced orders in <strong>O(k log n) time</strong> using reverse
                inorder traversal. The tree automatically balances itself using rotations (LL, RR, LR, RL) after
                each insertion.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Orders;
