"use client";

import { useState } from "react";
import { Cart as CartType, CartItem } from "@/types";
import { removeFromCart, updateCartItemQuantity, clearCart } from "@/lib/cart";

interface CartProps {
  cart: CartType;
  onCartUpdate: () => void;
}

export default function Cart({ cart, onCartUpdate }: CartProps) {
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleRemoveItem = (productName: string) => {
    removeFromCart(productName);
    onCartUpdate();
  };

  const handleQuantityChange = (productName: string, newQuantity: number) => {
    if (newQuantity >= 0) {
      updateCartItemQuantity(productName, newQuantity);
      onCartUpdate();
    }
  };

  const handleConfirmOrder = () => {
    setShowConfirmation(true);
  };

  const handleStartNewOrder = () => {
    clearCart();
    setShowConfirmation(false);
    onCartUpdate();
  };

  const handleCloseModal = () => {
    clearCart();
    setShowConfirmation(false);
    onCartUpdate();
  };

  const totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      {/* Order Confirmation Modal */}
      {showConfirmation && (
        <div
          className="fixed inset-0 flex items-center justify-center z-50 p-4"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.25)" }}
          onClick={handleCloseModal}
        >
          <div
            className="bg-white rounded-lg shadow-lg p-6 max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: "hsl(159, 69%, 38%)" }}
              >
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h2
                className="text-2xl font-bold mb-2"
                style={{ color: "hsl(14, 65%, 9%)" }}
              >
                Order Confirmed
              </h2>
              <p className="mb-6" style={{ color: "hsl(12, 20%, 44%)" }}>
                We hope you enjoy your food!
              </p>

              {/* Order Summary */}
              <div className="mb-6">
                <h3
                  className="font-semibold mb-3 text-left"
                  style={{ color: "hsl(14, 65%, 9%)" }}
                >
                  Order Summary
                </h3>
                <div className="space-y-3">
                  {cart.items.map((item: CartItem) => (
                    <div
                      key={item.product.name}
                      className="flex items-center gap-3"
                    >
                      <div className="w-12 h-12 rounded-lg flex-shrink-0 overflow-hidden">
                        <img
                          src={item.product.image.thumbnail}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 text-left">
                        <h4
                          className="font-medium"
                          style={{ color: "hsl(14, 65%, 9%)" }}
                        >
                          {item.product.name}
                        </h4>
                        <p
                          className="text-sm"
                          style={{ color: "hsl(12, 20%, 44%)" }}
                        >
                          {item.quantity}x @ ${item.product.price.toFixed(2)} $
                          {(item.quantity * item.product.price).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Total */}
              <div
                className="flex justify-between items-center mb-6 pt-4 border-t"
                style={{ borderColor: "hsl(13, 31%, 94%)" }}
              >
                <span
                  className="font-semibold"
                  style={{ color: "hsl(14, 65%, 9%)" }}
                >
                  Order Total
                </span>
                <span
                  className="font-bold text-lg"
                  style={{ color: "hsl(14, 65%, 9%)" }}
                >
                  ${cart.total.toFixed(2)}
                </span>
              </div>

              <button
                onClick={handleStartNewOrder}
                className="w-full text-white py-3 px-6 rounded-md transition-colors duration-200 font-semibold"
                style={{ backgroundColor: "hsl(14, 86%, 42%)" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = "hsl(14, 86%, 35%)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = "hsl(14, 86%, 42%)")
                }
              >
                Start New Order
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Cart Component */}
      <div className="bg-white rounded-[16px] shadow-lg p-6 h-fit">
        <h2
          className="text-2xl font-bold mb-6"
          style={{ color: "hsl(14, 65%, 9%)" }}
        >
          Your Cart ({totalItems})
        </h2>

        {cart.items.length === 0 ? (
          <div className="text-center text-brand-rose-400 py-8">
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
            <p style={{ color: "hsl(12, 20%, 44%)" }}>Your cart is empty</p>
          </div>
        ) : (
          <>
            <div className="space-y-4 mb-6">
              {cart.items.map((item: CartItem) => (
                <div
                  key={item.product.name}
                  className="flex items-center justify-between py-3 border-b"
                  style={{ borderColor: "hsl(13, 31%, 94%)" }}
                >
                  <div className="flex-1">
                    <h3
                      className="font-semibold"
                      style={{ color: "hsl(14, 65%, 9%)" }}
                    >
                      {item.product.name}
                    </h3>
                    <p
                      className="text-sm"
                      style={{ color: "hsl(12, 20%, 44%)" }}
                    >
                      <span className="text-brand-red font-bold text-base ">
                        {item.quantity}x
                      </span>{" "}
                      @ ${item.product.price.toFixed(2)} $
                      {(item.quantity * item.product.price).toFixed(2)}
                    </p>
                  </div>

                  <button
                    onClick={() => handleRemoveItem(item.product.name)}
                    className="w-6 border text-brand-rose-900 border-brand-rose-900 h-6 rounded-full transition-colors duration-200 flex items-center justify-center ml-2"
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.backgroundColor =
                        "hsl(13, 31%, 94%)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.backgroundColor =
                        "hsl(20, 50%, 98%)")
                    }
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
              ))}
            </div>

            <div
              className=" pt-4 mb-6"
              style={{ borderColor: "hsl(13, 31%, 94%)" }}
            >
              <div className="flex justify-between items-center">
                <span
                  className="text-lg font-semibold"
                  style={{ color: "hsl(14, 65%, 9%)" }}
                >
                  Order Total
                </span>
                <span
                  className="text-2xl font-bold"
                  style={{ color: "hsl(14, 65%, 9%)" }}
                >
                  ${cart.total.toFixed(2)}
                </span>
              </div>
            </div>

            <div
              className="flex items-center gap-2 text-sm mb-6"
              style={{ color: "hsl(12, 20%, 44%)" }}
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
              <span>This is a carbon-neutral delivery</span>
            </div>

            <button
              onClick={handleConfirmOrder}
              className="w-full text-white py-3 px-6 rounded-full transition-colors duration-200 font-semibold"
              style={{ backgroundColor: "hsl(14, 86%, 42%)" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "hsl(14, 86%, 35%)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "hsl(14, 86%, 42%)")
              }
            >
              Confirm Order
            </button>
          </>
        )}
      </div>
    </>
  );
}
