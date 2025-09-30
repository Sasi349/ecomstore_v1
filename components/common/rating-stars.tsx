import { Star, StarHalf } from "lucide-react"
import { cn } from "@/lib/utils"

interface RatingStarsProps {
  rating: number
  maxRating?: number
  size?: "sm" | "md" | "lg"
  showValue?: boolean
  className?: string
}

export function RatingStars({
  rating,
  maxRating = 5,
  size = "md",
  showValue = true,
  className
}: RatingStarsProps) {
  const sizeClasses = {
    sm: "h-3 w-3",
    md: "h-4 w-4",
    lg: "h-5 w-5"
  }

  const stars = []
  
  for (let i = 1; i <= maxRating; i++) {
    if (rating >= i) {
      stars.push(
        <Star
          key={i}
          className={cn("fill-yellow-400 text-yellow-400", sizeClasses[size])}
        />
      )
    } else if (rating >= i - 0.5) {
      stars.push(
        <StarHalf
          key={i}
          className={cn("fill-yellow-400 text-yellow-400", sizeClasses[size])}
        />
      )
    } else {
      stars.push(
        <Star
          key={i}
          className={cn("text-gray-300 dark:text-gray-600", sizeClasses[size])}
        />
      )
    }
  }

  return (
    <div className={cn("flex items-center gap-1", className)}>
      <div className="flex items-center gap-0.5">
        {stars}
      </div>
      {showValue && (
        <span className={cn(
          "text-muted-foreground font-medium ml-1",
          size === "sm" ? "text-xs" : "text-sm"
        )}>
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  )
}