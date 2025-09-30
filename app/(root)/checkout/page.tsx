"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { PaymentForm } from "@/components/forms/payment-form"
import { useCartStore } from "@/lib/store/cart-store"
import { PaymentFormData } from "@/lib/validations"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function CheckoutPage() {
  const router = useRouter()
  const { items, clearCart } = useCartStore()
  const [isProcessing, setIsProcessing] = useState(false)

  const handlePayment = async (data: PaymentFormData): Promise<boolean> => {
    setIsProcessing(true)

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000))

      // In a real app, you'd make an API call to process payment
      console.log('Processing payment:', data)

      // Clear cart and redirect to confirmation
      clearCart()
      router.push('/checkout/confirmation')

      return true
    } catch (error) {
      console.error('Payment error:', error)
      return false
    } finally {
      setIsProcessing(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="container-custom py-16">
        <div className="max-w-md mx-auto text-center">
          <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
          <p className="text-muted-foreground mb-6">
            Add some items to your cart before checking out.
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
      <div className="flex items-center gap-4 mb-8">
        <Button variant="ghost" asChild>
          <Link href="/cart">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Cart
          </Link>
        </Button>
        <h1 className="text-3xl font-bold">Checkout</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Payment Form */}
        <div className="lg:col-span-2">
          <PaymentForm onSubmit={handlePayment} isLoading={isProcessing} />
        </div>

        {/* Order Summary */}
        {/* <div className="lg:col-span-1">
          <CartSummary />
        </div> */}
      </div>
    </div>
  )
}