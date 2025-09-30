"use client"

import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { useCartStore } from "@/lib/store/cart-store"
import { formatPrice } from "@/lib/utils"
import { ShoppingBag, CreditCard } from "lucide-react"
import Link from "next/link"

export function CartSummary() {
  const { items, total, itemCount } = useCartStore()

  const shipping = total > 100 ? 0 : 10
  const tax = total * 0.08 // 8% tax
  const grandTotal = total + shipping + tax

  return (
    <Card className="sticky top-8">
      <CardHeader>
        <CardTitle className="flex items-center">
          <ShoppingBag className="mr-2 h-5 w-5" />
          Order Summary
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Summary Lines */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Subtotal ({itemCount} items)</span>
            <span>{formatPrice(total)}</span>
          </div>
          
          <div className="flex justify-between text-sm">
            <span>Shipping</span>
            <span>
              {shipping === 0 ? (
                <span className="text-green-600">Free</span>
              ) : (
                formatPrice(shipping)
              )}
            </span>
          </div>
          
          <div className="flex justify-between text-sm">
            <span>Tax</span>
            <span>{formatPrice(tax)}</span>
          </div>
          
          {shipping > 0 && (
            <div className="text-xs text-muted-foreground border-t pt-2">
              Free shipping on orders over $100
            </div>
          )}
        </div>

        <div className="border-t pt-4">
          <div className="flex justify-between font-semibold text-lg">
            <span>Total</span>
            <span>{formatPrice(grandTotal)}</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex flex-col gap-3">
        <Button asChild className="w-full" size="lg" disabled={items.length === 0}>
          <Link href="/checkout">
            <CreditCard className="mr-2 h-4 w-4" />
            Proceed to Checkout
          </Link>
        </Button>
        
        <Button variant="outline" asChild className="w-full">
          <Link href="/dashboard">
            Continue Shopping
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}