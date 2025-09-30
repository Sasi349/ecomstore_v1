"use client"

import { useState, useEffect } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Slider from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { getCategories, getBrands } from "@/lib/data/mock-api"
import { ProductFilters as FilterType } from "@/lib/types"
import { Search, X } from "lucide-react"
import { RatingStars } from "@/components/common/rating-stars"
import { formatPrice } from "@/lib/utils"

interface ProductFiltersProps {
    filters: FilterType
    onFiltersChange: (filters: FilterType) => void
}

export function ProductFilters({ filters, onFiltersChange }: ProductFiltersProps) {
    const [categories, setCategories] = useState<string[]>([])
    const [brands, setBrands] = useState<string[]>([])
    const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000])

    useEffect(() => {
        const loadData = async () => {
            const [categoriesData, brandsData] = await Promise.all([
                getCategories(),
                getBrands(),
            ])
            setCategories(categoriesData)
            setBrands(brandsData)
        }
        loadData()
    }, [])

    const handleSearchChange = (search: string) => {
        onFiltersChange({ ...filters, search: search || undefined })
    }

    const handleCategoryChange = (category: string) => {
        onFiltersChange({
            ...filters,
            category: filters.category === category ? undefined : category,
        })
    }

    const handlePriceRangeChange = (range: number[]) => {
        const newRange: [number, number] = [range[0], range[1]]
        setPriceRange(newRange)
        onFiltersChange({ ...filters, priceRange: newRange })
    }

    const handleBrandToggle = (brand: string) => {
        const currentBrands = filters.brands || []
        const newBrands = currentBrands.includes(brand)
            ? currentBrands.filter(b => b !== brand)
            : [...currentBrands, brand]

        onFiltersChange({
            ...filters,
            brands: newBrands.length > 0 ? newBrands : undefined,
        })
    }

    const handleRatingChange = (rating: number) => {
        onFiltersChange({
            ...filters,
            rating: filters.rating === rating ? undefined : rating,
        })
    }

    const handleSortChange = (sortValue: string) => {
        if (sortValue === 'none') {
            onFiltersChange({
                ...filters,
                sortBy: undefined,
                sortOrder: undefined,
            })
        } else {
            const [sortBy, sortOrder] = sortValue.split('-')
            onFiltersChange({
                ...filters,
                sortBy: sortBy as FilterType['sortBy'],
                sortOrder: sortOrder as 'asc' | 'desc',
            })
        }
    }

    const clearFilters = () => {
        onFiltersChange({})
        setPriceRange([0, 2000])
    }

    const activeFiltersCount = Object.keys(filters).filter(key =>
        filters[key as keyof FilterType] !== undefined &&
        filters[key as keyof FilterType] !== ''
    ).length

    return (
        <div className="space-y-6">
            {/* Search */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Search Products</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="relative">
                        <Search className=" absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input
                            placeholder="Search products..."
                            value={filters.search || ''}
                            onChange={(e:React.ChangeEvent<HTMLInputElement>) => handleSearchChange(e.target.value)}
                            className="pl-10 outline-none bg-transparent"
                        />
                    </div>
                </CardContent>
            </Card>

            {/* Sort */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Sort By</CardTitle>
                </CardHeader>
                <CardContent>
                    <Select
                        value={filters.sortBy ? `${filters.sortBy}-${filters.sortOrder}` : 'none'}
                        onValueChange={handleSortChange}
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="Choose sorting" />
                        </SelectTrigger>
                        <SelectContent className="bg-[#0F172A]">
                            <SelectItem value="none">Default</SelectItem>
                            <SelectItem value="name-asc">Name: A to Z</SelectItem>
                            <SelectItem value="name-desc">Name: Z to A</SelectItem>
                            <SelectItem value="price-asc">Price: Low to High</SelectItem>
                            <SelectItem value="price-desc">Price: High to Low</SelectItem>
                            <SelectItem value="rating-desc">Rating: High to Low</SelectItem>
                            <SelectItem value="newest">Newest First</SelectItem>
                        </SelectContent>
                    </Select>
                </CardContent>
            </Card>

            {/* Categories */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Categories</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-2">
                        {categories.map((category) => (
                            <div key={category} className="flex items-center space-x-2">
                                <Checkbox
                                    id={category}
                                    checked={filters.category === category}
                                    onCheckedChange={() => handleCategoryChange(category)}
                                />
                                <label
                                    htmlFor={category}
                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                                >
                                    {category}
                                </label>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Price Range */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Price Range</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        <Slider
                            value={priceRange}
                            onValueChange={handlePriceRangeChange}
                            max={2000}
                            min={0}
                            step={10}
                            className="w-full"
                        />
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                            <span>{formatPrice(priceRange[0])}</span>
                            <span>{formatPrice(priceRange[1])}</span>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Brands */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Brands</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                        {brands.map((brand) => (
                            <div key={brand} className="flex items-center space-x-2">
                                <Checkbox
                                    id={brand}
                                    checked={filters.brands?.includes(brand) || false}
                                    onCheckedChange={() => handleBrandToggle(brand)}
                                />
                                <label
                                    htmlFor={brand}
                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                                >
                                    {brand}
                                </label>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Rating Filter */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Minimum Rating</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-2">
                        {[4, 3, 2, 1].map((rating) => (
                            <div key={rating} className="flex items-center space-x-2">
                                <Checkbox
                                    id={`rating-${rating}`}
                                    checked={filters.rating === rating}
                                    onCheckedChange={() => handleRatingChange(rating)}
                                />
                                <label
                                    htmlFor={`rating-${rating}`}
                                    className="flex items-center cursor-pointer"
                                >
                                    <RatingStars rating={rating} size="sm" showValue={false} />
                                    <span className="ml-2 text-sm">& Up</span>
                                </label>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Clear Filters */}
            {activeFiltersCount > 0 && (
                <Button
                    variant="outline"
                    onClick={clearFilters}
                    className="w-full"
                >
                    <X className="mr-2 h-4 w-4" />
                    Clear All Filters ({activeFiltersCount})
                </Button>
            )}
        </div>
    )
}

export { Slider, Checkbox, Select, SelectContent, SelectItem, SelectTrigger, SelectValue }