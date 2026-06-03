"use client";

import { useState } from "react";

type MenuItem = {
    item_id: number;
    item_name: string | null;
    price: number;
    category: string | null;
};

type CartItem = MenuItem & {
    quantity: number;
};

export default function CartMenu({ menuItems }: { menuItems: MenuItem[] }) {
    const [cart, setCart] = useState<CartItem[]>([]);

    function addToCart(item: MenuItem) {
        setCart((currentCart) => {
            const existingItem = currentCart.find(
                (cartItem) => cartItem.item_id === item.item_id
            );

            if (existingItem) {
                return currentCart.map((cartItem) =>
                    cartItem.item_id === item.item_id
                        ? { ...cartItem, quantity: cartItem.quantity + 1 }
                        : cartItem
                );
            }

            return [...currentCart, { ...item, quantity: 1 }];
        });
    }

    function removeFromCart(itemId: number) {
        setCart((currentCart) =>
            currentCart
                .map((cartItem) =>
                    cartItem.item_id === itemId
                        ? { ...cartItem, quantity: cartItem.quantity - 1 }
                        : cartItem
                )
                .filter((cartItem) => cartItem.quantity > 0)
        );
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <>
            {menuItems.length === 0 ? (
                <p>No menu items found for this restaurant.</p>
            ) : (
                <div className="flex flex-wrap gap-7">
                    {menuItems.map((item) => (
                        <div
                            key={item.item_id}
                            className="border bg-slate-100 p-5 w-80 rounded-md"
                        >
                            <h3 className="font-bold text-2xl">
                                {item.item_name ?? "Unnamed item"}
                            </h3>
                            <p>Price : ₹{item.price}</p>
                            <p>Category : {item.category ?? "Not added"}</p>
                            <button
                                onClick={() => addToCart(item)}
                                className="mt-4 border px-4 py-1 rounded-md bg-green-200"
                            >
                                Add to Cart
                            </button>
                        </div>
                    ))}
                </div>
            )}

            <div className="mt-8 border bg-slate-100 p-5 rounded-md max-w-xl">
                <h2 className="text-2xl font-bold mb-4">Cart</h2>

                {cart.length === 0 ? (
                    <p>Your cart is empty.</p>
                ) : (
                    <>
                        {cart.map((item) => (
                            <div
                                key={item.item_id}
                                className="flex justify-between items-center border-b py-2"
                            >
                                <div>
                                    <p className="font-semibold">
                                        {item.item_name ?? "Unnamed item"}
                                    </p>
                                    <p>
                                        ₹{item.price} x {item.quantity}
                                    </p>
                                </div>
                                <button
                                    onClick={() => removeFromCart(item.item_id)}
                                    className="border px-3 py-1 rounded-md bg-red-100"
                                >
                                    Remove
                                </button>
                            </div>
                        ))}

                        <p className="font-bold mt-4">Total : ₹{total}</p>
                    </>
                )}
            </div>
        </>
    );
}
