// app/products/page.tsx - Fixed Mobile-Friendly Version
"use client"

import React, { useState, useMemo } from 'react'
import { Product } from '@/lib/types'
import productsData from '@/lib/data/products.json'
import { ProductCard } from '@/components/product/product-card'
import { ProductFilters } from '@/components/product/product-filters'
import { Button } from '@/components/ui/button'
import type { ProductFilters as FilterType } from '@/lib/types'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function ProductsPage() {
    const [searchQuery, setSearchQuery] = useState('')
    const [filters, setFilters] = useState<FilterType>({})
    const [showFilters, setShowFilters] = useState(false)

    // Filter, search, and sort logic memoized for performance
    const filteredProducts = useMemo(() => {
        let filtered: Product[] = (productsData as unknown as Product[])


        // Search filter
        if (searchQuery?.trim()) {
            filtered = filtered.filter((product: Product) =>
                product?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                product?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase())
            )
        }

        // Category filter
        if (filters.category) {
            filtered = filtered.filter((product) => product.category === filters.category)
        }

        // Price range filter
        if (filters.priceRange) {
            filtered = filtered.filter(
                (product) =>
                    product.price >= filters.priceRange![0] &&
                    product.price <= filters.priceRange![1]
            )
        }

        // Rating filter
        if (filters.rating) {
            filtered = filtered.filter((product) => product.rating >= filters.rating!)
        }

        // In stock filter
        if (filters.inStock) {
            filtered = filtered.filter((product) => product.inStock)
        }

        // Brand filter
        if (filters.brands && filters.brands.length > 0) {
            filtered = filtered.filter((product) => filters.brands!.includes(product.brand))
        }

        // Sorting
        if (filters.sortBy) {
            filtered = [...filtered].sort((a, b) => {
                const order = filters.sortOrder === 'desc' ? -1 : 1

                switch (filters.sortBy) {
                    case 'name':
                        return order * a.name.localeCompare(b.name)
                    case 'price':
                        return order * (a.price - b.price)
                    case 'rating':
                        return order * (a.rating - b.rating)
                    case 'newest':
                        return order * (new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
                    default:
                        return 0
                }
            })
        }

        return filtered
    }, [searchQuery, filters])

    // Calculate active filters count
    // const activeFiltersCount = Object.keys(filters).filter(key => {
    //     const value = filters[key as keyof FilterType]
    //     return value !== undefined && value !== '' &&
    //         !(Array.isArray(value) && value.length === 0)
    // }).length

    const handleClearFilters = () => {
        setFilters({})
        setSearchQuery('')
    }

    return (
        <div className="min-h-screen dark:bg-gray-900">
            <div className="container-custom py-6 md:py-8">
                {/* Header Section */}
                <div className="mb-6 md:mb-8">
                    <div className="flex flex-col gap-4">
                        {/* Title */}
                        <div>
                            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2">
                                All Products
                            </h1>
                        </div>

                        {/* Search Bar - Full Width on Mobile */}
                    </div>
                </div>


                {/* Main Content - Responsive Layout */}
                <div className="flex flex-col lg:flex-row gap-6">
                    {/* Sidebar Filters - Collapsible on Mobile */}
                    <aside
                        className={cn(
                            "w-full lg:w-80 transition-all duration-300 ease-in-out",
                            // On mobile: full width, collapsible
                            showFilters ? "block" : "hidden lg:block",
                            // On desktop: always visible, sticky
                            "lg:sticky lg:top-24 lg:self-start"
                        )}
                    >
                        {/* Mobile: Full screen overlay style */}
                        <div className={cn(
                            "lg:block",
                            showFilters && "fixed inset-0 z-50 bg-black/50 lg:bg-transparent lg:relative lg:inset-auto"
                        )}>
                            <div className={cn(
                                "bg-white dark:bg-gray-900 lg:bg-transparent",
                                "h-full overflow-y-auto lg:h-auto",
                                "p-4 lg:p-0",
                                showFilters && "animate-slide-up"
                            )}>
                                {/* Mobile Header */}
                                <div className="flex items-center justify-between mb-4 lg:hidden pb-4 border-b border-gray-200 dark:border-gray-700">
                                    <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                                        Filters
                                    </h2>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => setShowFilters(false)}
                                        className="h-8 w-8"
                                    >
                                        <X className="h-5 w-5" />
                                    </Button>
                                </div>

                                {/* Filters Component */}
                                <ProductFilters
                                    filters={filters}
                                    onFiltersChange={(newFilters) => {
                                        setFilters(newFilters)
                                        // Auto-close filters on mobile after selection
                                        if (window.innerWidth < 1024) {
                                            setTimeout(() => setShowFilters(false), 300)
                                        }
                                    }}
                                />

                                {/* Mobile Apply Button */}
                                <div className="lg:hidden mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                                    <Button
                                        onClick={() => setShowFilters(false)}
                                        className="w-full"
                                        size="lg"
                                    >
                                        Apply Filters
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Products Grid - Responsive */}
                    <section className="flex-1 min-w-0">
                        {filteredProducts.length === 0 ? (
                            <div className="text-center py-12 md:py-16">
                                <div className="max-w-md mx-auto px-4">
                                    <div className="w-20 h-20 md:w-24 md:h-24 mx-auto mb-4 md:mb-6 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
                                        <span className="text-3xl md:text-4xl">🔍</span>
                                    </div>
                                    <h3 className="text-lg md:text-xl font-semibold mb-2 text-gray-900 dark:text-gray-100">
                                        No products found
                                    </h3>
                                    <p className="text-sm md:text-base text-muted-foreground mb-4 md:mb-6">
                                        We couldn&apos;t find any products matching your criteria.
                                    </p>
                                    <Button
                                        variant="outline"
                                        onClick={handleClearFilters}
                                        className="gap-2"
                                    >
                                        <X className="h-4 w-4" />
                                        Clear all filters
                                    </Button>
                                </div>
                            </div>
                        ) : (
                            <div className={cn(
                                "grid gap-4 md:gap-6",
                                // Responsive grid columns
                                "grid-cols-1",                    // 1 column on mobile
                                "sm:grid-cols-2",                 // 2 columns on small screens
                                "lg:grid-cols-3",                 // 2 columns on large screens (with sidebar)
                                "xl:grid-cols-3",                 // 3 columns on xl screens
                                // When sidebar is hidden, show more columns
                                !showFilters && "lg:grid-cols-3 xl:grid-cols-3"
                            )}>
                                {filteredProducts.map((product) => (
                                    <ProductCard
                                        key={product.id}
                                        product={product}
                                        variant={'default'}
                                    />
                                ))}
                            </div>
                        )}
                    </section>
                </div>
            </div>
        </div>
    )
}

// Additional CSS for mobile filters animation (add to globals.css if not present)
/*
@keyframes slide-up {
  from {
    transform: translateY(100%);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.animate-slide-up {
  animation: slide-up 0.3s ease-out forwards;
}
*/