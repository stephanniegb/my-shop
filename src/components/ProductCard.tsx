"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Product } from "@/types";
import {
  addToCart,
  updateCartItemQuantity,
  getCartItemQuantity,
} from "@/lib/cart";

interface ProductCardProps {
  product: Product;
  onCartUpdate: () => void;
  cartUpdateKey: number;
}

export default function ProductCard({
  product,
  onCartUpdate,
  cartUpdateKey,
}: ProductCardProps) {
  const [quantity, setQuantity] = useState(0);

  useEffect(() => {
    setQuantity(getCartItemQuantity(product.name));
  }, [product.name, cartUpdateKey]);

  const handleAddToCart = () => {
    addToCart(product, 1);
    setQuantity(quantity + 1);
    onCartUpdate();
  };

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= 0) {
      updateCartItemQuantity(product.name, newQuantity);
      setQuantity(newQuantity);
      onCartUpdate();
    }
  };

  return (
    <div>
      <div className="relative h-[250px] rounded-[8px] w-[250px]">
        <Image
          src={product.image.thumbnail}
          alt={product.name}
          fill
          className="object-cover overflow-clip rounded-[8px]"
          unoptimized
        />
        <div className="absolute w-[200px] bottom-[-20px] left-1/2 -translate-x-1/2">
          {quantity === 0 ? (
            <button
              onClick={handleAddToCart}
              className="w-full max-w-[200px] font-bold border border-brand-red shadow-2xl text-black bg-white  rounded-full py-2 px-4  transition-colors duration-200 flex items-center justify-center gap-2"
            >
              <span className="text-brand-red">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <g fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M7.5 18a1.5 1.5 0 1 1 0 3a1.5 1.5 0 0 1 0-3Zm9 0a1.5 1.5 0 1 1 0 3a1.5 1.5 0 0 1 0-3Z" />
                    <path
                      stroke-linecap="round"
                      d="M13 13v-2m0 0V9m0 2h2m-2 0h-2M2 3l.261.092c1.302.457 1.953.686 2.325 1.231s.372 1.268.372 2.715V9.76c0 2.942.063 3.912.93 4.826c.866.914 2.26.914 5.05.914H12m4.24 0c1.561 0 2.342 0 2.894-.45c.551-.45.709-1.214 1.024-2.743l.5-2.424c.347-1.74.52-2.609.076-3.186c-.443-.577-1.96-.577-3.645-.577h-6.065m-6.066 0H7"
                    />
                  </g>
                </svg>
              </span>
              Add to Cart
            </button>
          ) : (
            <div className="w-full text-white max-w-[200px] font-bold border border-brand-red shadow-2xl  bg-brand-red  rounded-full py-2 px-4  transition-colors duration-200 flex items-center justify-between gap-2">
              <button
                onClick={() => handleQuantityChange(quantity - 1)}
                className="w-6 h-6 grid place-items-center text-white border border-white rounded-full"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20 12H4"
                  />
                </svg>
              </button>

              <span className="text-lg font-semibold px-4">{quantity}</span>

              <button
                onClick={() => handleQuantityChange(quantity + 1)}
                className="w-6 h-6 grid place-items-center text-white border border-white rounded-full"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                >
                  <path
                    fill="currentColor"
                    d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5z"
                  />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="mt-12">
        <p className="text-sm  text-brand-rose-400">{product.name}</p>
        <h3 className="text-lg font-semibold mb-1 text-brand-rose-900">
          {product.category}
        </h3>

        <p className="text-lg font-bold mb-4 text-brand-red">
          ${product.price.toFixed(2)}
        </p>
      </div>
    </div>
  );
}
