"use client"

import { ProductCard } from "./product-card"
import { Product } from "@/lib/types"
import { cn } from "@/lib/utils"

interface ProductGridProps {
  products: Product[]
  className?: string
  variant?: "default" | "compact"
}

export function ProductGrid({ products, className, variant = "default" }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="max-w-md mx-auto">
          <div className="w-24 h-24 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
            <span className="text-4xl">📦</span>
          </div>
          <h3 className="text-lg font-semibold mb-2">No products found</h3>
          <p className="text-muted-foreground">
            Try adjusting your search or filter criteria.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className={cn("product-grid", className)}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          variant={variant}
        />
      ))}
    </div>
  )
}

