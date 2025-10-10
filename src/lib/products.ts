import { Product } from "./types";
import headphonesImg from "@/assets/products/headphones.jpg";
import smartwatchImg from "@/assets/products/smartwatch.jpg";
import laptopImg from "@/assets/products/laptop.jpg";
import speakerImg from "@/assets/products/speaker.jpg";
import smartphoneImg from "@/assets/products/smartphone.jpg";
import cameraImg from "@/assets/products/camera.jpg";
import controllerImg from "@/assets/products/controller.jpg";
import sunglassesImg from "@/assets/products/sunglasses.jpg";
import backpackImg from "@/assets/products/backpack.jpg";
import perfumeImg from "@/assets/products/perfume.jpg";

export const products: Product[] = [
  {
    id: "prod-001",
    name: "Premium Wireless Headphones",
    description: "High-quality wireless headphones with active noise cancellation, 30-hour battery life, and premium sound quality.",
    price: 299.99,
    category: "Audio",
    image: headphonesImg,
    inStock: true,
  },
  {
    id: "prod-002",
    name: "Smart Fitness Watch",
    description: "Track your fitness goals with this elegant smartwatch featuring heart rate monitoring, GPS, and water resistance.",
    price: 399.99,
    category: "Wearables",
    image: smartwatchImg,
    inStock: true,
  },
  {
    id: "prod-003",
    name: "Ultra-Slim Laptop",
    description: "Powerful performance in a sleek design. Features the latest processor, 16GB RAM, and 512GB SSD storage.",
    price: 1299.99,
    category: "Electronics",
    image: laptopImg,
    inStock: true,
  },
  {
    id: "prod-004",
    name: "Portable Bluetooth Speaker",
    description: "360-degree sound with deep bass. Waterproof design perfect for outdoor adventures.",
    price: 149.99,
    category: "Audio",
    image: speakerImg,
    inStock: true,
  },
  {
    id: "prod-005",
    name: "Pro Smartphone",
    description: "Flagship smartphone with advanced camera system, 5G connectivity, and all-day battery life.",
    price: 899.99,
    category: "Electronics",
    image: smartphoneImg,
    inStock: true,
  },
  {
    id: "prod-006",
    name: "Professional Camera",
    description: "Capture stunning photos with this professional-grade camera featuring 4K video and interchangeable lenses.",
    price: 1899.99,
    category: "Photography",
    image: cameraImg,
    inStock: true,
  },
  {
    id: "prod-007",
    name: "Gaming Controller",
    description: "Ergonomic wireless gaming controller with customizable buttons and precision controls.",
    price: 79.99,
    category: "Gaming",
    image: controllerImg,
    inStock: true,
  },
  {
    id: "prod-008",
    name: "Designer Sunglasses",
    description: "UV-protected polarized lenses in a timeless aviator frame. Includes premium case.",
    price: 199.99,
    category: "Fashion",
    image: sunglassesImg,
    inStock: true,
  },
  {
    id: "prod-009",
    name: "Leather Backpack",
    description: "Handcrafted leather backpack with laptop compartment and multiple pockets. Perfect for work or travel.",
    price: 249.99,
    category: "Fashion",
    image: backpackImg,
    inStock: true,
  },
  {
    id: "prod-010",
    name: "Luxury Perfume",
    description: "Exquisite fragrance with notes of jasmine, vanilla, and sandalwood. Long-lasting and elegant.",
    price: 129.99,
    category: "Beauty",
    image: perfumeImg,
    inStock: true,
  },
];

export const categories = ["All", "Audio", "Wearables", "Electronics", "Photography", "Gaming", "Fashion", "Beauty"];
