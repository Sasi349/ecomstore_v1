

// app/cart/page.tsx
"use client"

import { CartItemComponent } from "@/components/cart/cart-item"
import { CartSummary } from "@/components/cart/cart-summary"
import { useCartStore } from "@/lib/store/cart-store"
import { Button } from "@/components/ui/button"
import { ShoppingCart, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function CartPage() {
    const { items, clearCart } = useCartStore()

    if (items.length === 0) {
        return (
            <div className="container-custom py-16">
                <div className="max-w-md mx-auto text-center">
                    <div className="w-24 h-24 mx-auto mb-6 bg-muted rounded-full flex items-center justify-center">
                        <ShoppingCart className="w-12 h-12 text-muted-foreground" />
                    </div>
                    <h1 className="text-2xl font-bold mb-2">Your cart is empty</h1>
                    <p className="text-muted-foreground mb-6">
                        Looks like you haven&apos;t added anything to your cart yet.
                    </p>
                    <Button asChild>
                        <Link href="/dashboard">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Start Shopping
                        </Link>
                    </Button>
                </div>
            </div>
        )
    }

    return (
        <div className="container-custom py-8">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold">Shopping Cart</h1>
                <Button
                    variant="outline"
                    onClick={clearCart}
                    className="text-destructive hover:text-destructive"
                >
                    Clear Cart
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Cart Items */}
                <div className="lg:col-span-2">
                    <div className="bg-card rounded-lg p-6">
                        {items.map((item) => (
                            <CartItemComponent key={item.id} item={item} />
                        ))}
                    </div>
                </div>

                {/* Cart Summary */}
                <div className="lg:col-span-1">
                    <CartSummary />
                </div>
            </div>
        </div>
    )
}