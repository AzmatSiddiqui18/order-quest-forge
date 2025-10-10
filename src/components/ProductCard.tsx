import { Card, CardContent, CardFooter } from "./ui/card";
import { Button } from "./ui/button";
import { Product } from "@/lib/types";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { Badge } from "./ui/badge";

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();

  return (
    <Card className="group overflow-hidden border hover:shadow-[var(--shadow-hover)] transition-all duration-300 bg-card">
      <div className="relative aspect-square overflow-hidden bg-muted/30">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <Badge className="absolute top-2 right-2 bg-accent text-accent-foreground text-xs">
          {product.category}
        </Badge>
      </div>
      <CardContent className="p-3 md:p-4">
        <h3 className="font-semibold text-sm md:text-base line-clamp-2 text-card-foreground mb-1">{product.name}</h3>
        <p className="text-xs text-muted-foreground mt-1 line-clamp-1 hidden md:block">{product.description}</p>
        <div className="flex items-baseline gap-2 mt-2">
          <p className="text-xl md:text-2xl font-bold text-secondary">${product.price.toFixed(2)}</p>
        </div>
      </CardContent>
      <CardFooter className="p-3 md:p-4 pt-0">
        <Button
          onClick={() => addToCart(product)}
          className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground"
          size="sm"
          disabled={!product.inStock}
        >
          <ShoppingCart className="mr-2 h-3 w-3 md:h-4 md:w-4" />
          <span className="text-xs md:text-sm">{product.inStock ? "Add to Cart" : "Out of Stock"}</span>
        </Button>
      </CardFooter>
    </Card>
  );
};
