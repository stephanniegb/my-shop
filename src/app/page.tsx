"use client";

import { useState, useEffect } from "react";
import { Product, Cart as CartType } from "@/types";
import { getCartFromStorage } from "@/lib/cart";
import ProductCard from "@/components/ProductCard";
import Cart from "@/components/Cart";

// Dummy product data
const dummyProducts: Product[] = [
  {
    image: {
      thumbnail:
        "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=300&h=200&fit=crop",
      mobile:
        "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=300&fit=crop",
      tablet:
        "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&h=400&fit=crop",
      desktop:
        "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&h=500&fit=crop",
    },
    name: "Waffle with Berries",
    category: "Waffle",
    price: 6.5,
  },
  {
    image: {
      thumbnail:
        "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=300&h=200&fit=crop",
      mobile:
        "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop",
      tablet:
        "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&h=400&fit=crop",
      desktop:
        "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&h=500&fit=crop",
    },
    name: "Vanilla Bean Crème Brûlée",
    category: "Crème Brûlée",
    price: 7.0,
  },
  {
    image: {
      thumbnail:
        "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=300&h=200&fit=crop",
      mobile:
        "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=400&h=300&fit=crop",
      tablet:
        "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=600&h=400&fit=crop",
      desktop:
        "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=800&h=500&fit=crop",
    },
    name: "Macaron Mix of Five",
    category: "Macaron",
    price: 8.0,
  },
  {
    image: {
      thumbnail:
        "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=300&h=200&fit=crop",
      mobile:
        "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop",
      tablet:
        "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&h=400&fit=crop",
      desktop:
        "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&h=500&fit=crop",
    },
    name: "Classic Tiramisu",
    category: "Tiramisu",
    price: 5.5,
  },
  {
    image: {
      thumbnail:
        "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=300&h=200&fit=crop",
      mobile:
        "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&h=300&fit=crop",
      tablet:
        "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=600&h=400&fit=crop",
      desktop:
        "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=800&h=500&fit=crop",
    },
    name: "Pistachio Baklava",
    category: "Baklava",
    price: 4.0,
  },
  {
    image: {
      thumbnail:
        "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=300&h=200&fit=crop",
      mobile:
        "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&h=300&fit=crop",
      tablet:
        "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=600&h=400&fit=crop",
      desktop:
        "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=800&h=500&fit=crop",
    },
    name: "Lemon Meringue Pie",
    category: "Pie",
    price: 5.0,
  },
  {
    image: {
      thumbnail:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&h=200&fit=crop",
      mobile:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
      tablet:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=400&fit=crop",
      desktop:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&h=500&fit=crop",
    },
    name: "Red Velvet Cake",
    category: "Cake",
    price: 4.5,
  },
  {
    image: {
      thumbnail:
        "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=300&h=200&fit=crop",
      mobile:
        "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=300&fit=crop",
      tablet:
        "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&h=400&fit=crop",
      desktop:
        "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&h=500&fit=crop",
    },
    name: "Salted Caramel Brownie",
    category: "Brownie",
    price: 4.5,
  },
  {
    image: {
      thumbnail:
        "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=300&h=200&fit=crop",
      mobile:
        "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400&h=300&fit=crop",
      tablet:
        "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&h=400&fit=crop",
      desktop:
        "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&h=500&fit=crop",
    },
    name: "Vanilla Panna Cotta",
    category: "Panna Cotta",
    price: 6.5,
  },
];

export default function Home() {
  const [products, setProducts] = useState<Product[]>(dummyProducts);
  const [cart, setCart] = useState<CartType>({ items: [], total: 0 });
  const [cartUpdateKey, setCartUpdateKey] = useState(0);

  useEffect(() => {
    // Load cart from localStorage
    setCart(getCartFromStorage());
  }, []);

  const handleCartUpdate = () => {
    setCart(getCartFromStorage());
    setCartUpdateKey((prev) => prev + 1);
  };

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "hsl(20, 50%, 98%)" }}
    >
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Product List Section */}
          <div className="lg:col-span-2">
            <h1
              className="text-3xl font-bold mb-8"
              style={{ color: "hsl(14, 65%, 9%)" }}
            >
              Desserts
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product.name}
                  product={product}
                  onCartUpdate={handleCartUpdate}
                  cartUpdateKey={cartUpdateKey}
                />
              ))}
            </div>
          </div>

          {/* Cart Section */}
          <div className="lg:col-span-1">
            <Cart cart={cart} onCartUpdate={handleCartUpdate} />
          </div>
        </div>
      </div>
    </div>
  );
}
