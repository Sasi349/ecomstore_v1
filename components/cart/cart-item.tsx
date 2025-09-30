"use client"

import Image from "next/image"
import { Minus, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PriceDisplay } from "@/components/common/price-display"
import { useCartStore } from "@/lib/store/cart-store"
import { CartItem } from "@/lib/types"
import { useState } from "react"
import { formatPrice } from "@/lib/utils"

interface CartItemComponentProps {
  item: CartItem
}

export function CartItemComponent({ item }: CartItemComponentProps) {
  const { updateQuantity, removeItem } = useCartStore()
  const [isUpdating, setIsUpdating] = useState(false)

  const handleQuantityChange = async (newQuantity: number) => {
    setIsUpdating(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 200)) // Simulate API delay
      updateQuantity(item.id, newQuantity)
    } finally {
      setIsUpdating(false)
    }
  }

  const handleRemove = async () => {
    setIsUpdating(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 200))
      removeItem(item.id)
    } finally {
      setIsUpdating(false)
    }
  }

  const itemTotal = (item.product.price + (item.selectedVariant?.priceModifier || 0)) * item.quantity

  return (
    <div className="flex gap-4 py-6 border-b">
      {/* Product Image */}
      <div className="relative w-24 h-24 bg-muted rounded-lg overflow-hidden flex-shrink-0">
        <Image
          src={item.product.images[0]}
          alt={item.product.name}
          fill
          className="object-cover"
        />
      </div>

      {/* Product Info */}
      <div className="flex-1 min-w-0">
        <h3 className="text-base font-semibold line-clamp-2 mb-1">
          {item.product.name}
        </h3>
        
        <div className="text-sm text-muted-foreground mb-2">
          {item.product.category}
          {item.selectedVariant && (
            <span className="ml-2">• {item.selectedVariant.name}: {item.selectedVariant.value}</span>
          )}
        </div>

        <div className="flex items-center justify-between">
          <PriceDisplay 
            price={item.product.price + (item.selectedVariant?.priceModifier || 0)}
            originalPrice={item.product.originalPrice}
            size="sm"
          />

          {/* Quantity Controls */}
          <div className="flex items-center gap-2">
            <div className="flex items-center border rounded-lg">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => handleQuantityChange(item.quantity - 1)}
                disabled={isUpdating || item.quantity <= 1}
              >
                <Minus className="h-3 w-3" />
              </Button>
              
              <span className="px-3 py-1 text-sm font-medium min-w-[2rem] text-center">
                {item.quantity}
              </span>
              
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => handleQuantityChange(item.quantity + 1)}
                disabled={isUpdating || item.quantity >= item.product.stockQuantity}
              >
                <Plus className="h-3 w-3" />
              </Button>
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-destructive hover:text-destructive"
              onClick={handleRemove}
              disabled={isUpdating}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Item Total */}
        <div className="mt-2 text-right">
          <span className="text-sm text-muted-foreground">Total: </span>
          <span className="font-semibold">{formatPrice(itemTotal)}</span>
        </div>
      </div>
    </div>
  )
}