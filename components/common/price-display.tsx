// components/common/price-display.tsx - FIXED
import { formatPrice, calculateDiscount } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface PriceDisplayProps {
  price: number
  originalPrice?: number
  className?: string
  showDiscount?: boolean
  size?: "sm" | "md" | "lg"
}

export function PriceDisplay({
  price,
  originalPrice,
  className,
  showDiscount = true,
  size = "md"
}: PriceDisplayProps) {
  const hasDiscount = originalPrice && originalPrice > price
  const discount = hasDiscount ? calculateDiscount(originalPrice, price) : 0

  const sizeClasses = {
    sm: "text-base",
    md: "text-xl",
    lg: "text-2xl"
  }

  return (
    <div className={cn("flex items-center gap-2 flex-wrap", className)}>
      <span className={cn(
        "font-bold text-gray-900 dark:text-gray-100", 
        sizeClasses[size]
      )}>
        {formatPrice(price)}
      </span>
      
      {hasDiscount && (
        <>
          <span className={cn(
            "text-muted-foreground line-through", 
            size === "sm" ? "text-xs" : size === "md" ? "text-sm" : "text-base"
          )}>
            {formatPrice(originalPrice)}
          </span>
          {showDiscount && discount > 0 && (
            <Badge variant="destructive" className="text-xs font-semibold">
              -{discount}% OFF
            </Badge>
          )}
        </>
      )}
    </div>
  )
}