"use client"

import Image from "next/image"
import Link from "next/link"
import { ShoppingCart, Heart, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PriceDisplay } from "@/components/common/price-display"
import { RatingStars } from "@/components/common/rating-stars"
import { useCartStore } from "@/lib/store/cart-store"
import { Product } from "@/lib/types"
import { cn, truncateText } from "@/lib/utils"
import { useState } from "react"

interface ProductCardProps {
    product: Product
    className?: string
    variant?: "default" | "compact"
    viewMode?: "grid" | "list"
}

export function ProductCard({ product, className, variant = "default", viewMode = "grid" }: ProductCardProps) {
    const { addItem } = useCartStore()
    const [isLoading, setIsLoading] = useState(false)
    const [imageError, setImageError] = useState(false)

    const handleAddToCart = async (e: React.MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()

        setIsLoading(true)
        try {
            addItem(product, 1)
            // Simulate API call delay
            await new Promise(resolve => setTimeout(resolve, 300))
        } finally {
            setIsLoading(false)
        }
    }

    const handleImageError = () => {
        setImageError(true)
    }

    const isCompact = variant === "compact"
    const isListView = viewMode === "list"
    const isGridView = viewMode === "grid"

    const imageUrl = imageError
        ? `https://picsum.photos/400/300?random=${product.id}`
        : product.images[0]

    return (
        <Card className={cn(
            "group overflow-hidden hover:shadow-lg transition-all duration-300 animate-fade-in",
            className,
            isListView ? "flex flex-row gap-4" : "flex flex-col"
        )}>
            <Link href={`/products/${product.id}`}>
                {/* Image container */}
                <div className={cn(
                    "relative overflow-hidden bg-muted flex-shrink-0",
                    isListView ? "w-48 h-auto" : (isCompact ? "h-48" : "h-64")
                )}>
                    <Image
                        src={imageUrl}
                        alt={product.name}
                        fill={isGridView}
                        width={isListView ? 192 : undefined}
                        height={isListView ? 144 : undefined}
                        className={cn(
                            "object-cover transition-transform duration-300 group-hover:scale-105",
                            isListView && "rounded-l-md"
                        )}
                        onError={handleImageError}
                    />

                    {/* Badges */}
                    <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
                        {product.originalPrice && product.originalPrice > product.price && (
                            <Badge variant="destructive" className="text-xs">
                                SALE
                            </Badge>
                        )}
                        {!product.inStock && (
                            <Badge variant="secondary" className="text-xs">
                                OUT OF STOCK
                            </Badge>
                        )}
                    </div>

                    {/* Action buttons */}
                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                        <div className="flex flex-col gap-1">
                            <Button size="icon" variant="secondary" className="h-8 w-8">
                                <Heart className="h-4 w-4" />
                                <span className="sr-only">Add to wishlist</span>
                            </Button>
                            <Button size="icon" variant="secondary" className="h-8 w-8">
                                <Eye className="h-4 w-4" />
                                <span className="sr-only">Quick view</span>
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <CardContent className={cn(
                    isListView ? "flex-1 p-4 flex flex-col justify-between" : "p-4",
                    isCompact && "p-3"
                )}>
                    {/* Category */}
                    <div className="mb-2">
                        <span className="text-xs text-muted-foreground uppercase tracking-wider">
                            {product.category}
                        </span>
                    </div>

                    {/* Title */}
                    <h3 className={cn(
                        "font-semibold mb-2 line-clamp-2",
                        isCompact ? "text-sm" : "text-base"
                    )}>
                        {truncateText(product.name, isCompact ? 40 : 60)}
                    </h3>

                    {/* Only show description snippet in list view */}
                    {isListView && (
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-3">{product.description}</p>
                    )}

                    {/* Rating */}
                    <div className="mb-3 flex items-center">
                        <RatingStars
                            rating={product.rating}
                            size={isCompact ? "sm" : "md"}
                        />
                        <span className="text-xs text-muted-foreground ml-1">
                            ({product.reviewCount})
                        </span>
                    </div>

                    {/* Price */}
                    <div className="mb-4">
                        <PriceDisplay
                            price={product.price}
                            originalPrice={product.originalPrice}
                            size={isCompact ? "sm" : "md"}
                        />
                    </div>

                    {/* Add to Cart Button */}
                    <Button
                        onClick={handleAddToCart}
                        disabled={!product.inStock || isLoading}
                        className="w-full"
                        size={isCompact ? "sm" : "default"}
                    >
                        {isLoading ? (
                            <div className="flex items-center justify-center">
                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                                Adding...
                            </div>
                        ) : (
                            <>
                                <ShoppingCart className="mr-2 h-4 w-4" />
                                {product.inStock ? "Add to Cart" : "Out of Stock"}
                            </>
                        )}
                    </Button>
                </CardContent>
            </Link>
        </Card>
    )
}
