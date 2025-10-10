import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/products";
import { Link } from "react-router-dom";
import { ArrowRight, Tag, Zap, TrendingUp } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";
import { ScrollArea } from "@/components/ui/scroll-area";

const categories = [
  { name: "Electronics", icon: "📱" },
  { name: "Fashion", icon: "👕" },
  { name: "Home", icon: "🏠" },
  { name: "Beauty", icon: "💄" },
  { name: "Sports", icon: "⚽" },
  { name: "Books", icon: "📚" },
  { name: "Toys", icon: "🧸" },
  { name: "Automotive", icon: "🚗" },
];

const Index = () => {
  const featuredProducts = products.slice(0, 8);

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section 
        className="relative h-[400px] md:h-[500px] flex items-center overflow-hidden bg-gradient-to-r from-primary via-secondary to-primary"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(59, 2, 112, 0.95), rgba(111, 0, 255, 0.85)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="container mx-auto px-4 z-10">
          <div className="max-w-2xl animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 backdrop-blur-sm mb-4">
              <Tag className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium text-accent">Special Offer</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white">
              Shop Smarter,<br />Save Bigger
            </h1>
            <p className="text-lg md:text-xl mb-6 text-white/90">
              Discover amazing deals on your favorite products with lightning-fast delivery
            </p>
            <Link to="/products">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-lg">
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Categories - Horizontal Scroll */}
      <section className="py-6 bg-card border-b">
        <div className="container mx-auto px-4">
          <ScrollArea className="w-full">
            <div className="flex gap-4 pb-2">
              {categories.map((category) => (
                <Link 
                  key={category.name}
                  to="/products"
                  className="flex flex-col items-center justify-center min-w-[100px] p-4 rounded-lg bg-accent/20 hover:bg-accent/40 transition-all hover:scale-105"
                >
                  <span className="text-3xl mb-2">{category.icon}</span>
                  <span className="text-sm font-medium text-foreground whitespace-nowrap">{category.name}</span>
                </Link>
              ))}
            </div>
          </ScrollArea>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2 text-foreground">Featured Products</h2>
              <p className="text-muted-foreground">Handpicked items just for you</p>
            </div>
            <Link to="/products">
              <Button variant="outline" className="hidden md:flex">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-8 md:hidden">
            <Link to="/products">
              <Button variant="outline" size="lg" className="w-full">
                View All Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gradient-to-br from-accent/10 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3 text-foreground">Why Shop With Us</h2>
            <p className="text-muted-foreground">Advanced technology for superior shopping experience</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 rounded-lg bg-card shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-hover)] transition-shadow">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gradient-to-br from-secondary to-primary flex items-center justify-center">
                <Zap className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">Lightning Fast</h3>
              <p className="text-sm text-muted-foreground">Instant order lookup with O(1) hash table performance</p>
            </div>
            <div className="text-center p-6 rounded-lg bg-card shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-hover)] transition-shadow">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gradient-to-br from-accent to-secondary flex items-center justify-center">
                <TrendingUp className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">Smart Sorting</h3>
              <p className="text-sm text-muted-foreground">Efficient price sorting with self-balancing AVL trees</p>
            </div>
            <div className="text-center p-6 rounded-lg bg-card shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-hover)] transition-shadow">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Tag className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">Best Prices</h3>
              <p className="text-sm text-muted-foreground">Optimized algorithms to find the best deals for you</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
