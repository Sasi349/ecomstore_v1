"use client"

import { useEffect, useState } from "react"
import { ProductGrid } from "@/components/product/product-grid"
import { LoadingSpinner } from "@/components/common/loading-spinner"
import { getProducts } from "@/lib/data/mock-api"
import { Product } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { ArrowRight, ShoppingBag, Star, Users } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([])
  const [newProducts, setNewProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const allProducts = await getProducts()

        // Get featured products (highest rated)
        const featured = allProducts
          .filter(p => p.rating >= 4.5)
          .sort((a, b) => b.rating - a.rating)
          .slice(0, 8)

        // Get new products (most recent)
        const newest = allProducts
          .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
          .slice(0, 4)

        setFeaturedProducts(featured)
        setNewProducts(newest)
      } catch (error) {
        console.error('Error loading products:', error)
      } finally {
        setIsLoading(false)
      }
    }

    loadProducts()
  }, [])

  if (isLoading) {
    return (
      <div className="container-custom py-16">
        <LoadingSpinner size="lg" className="mx-auto" />
      </div>
    )
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary/10 via-accent/5 to-secondary/10">
        <div className="container-custom py-16 md:py-24">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Discover Amazing
              <span className="block text-primary">Products</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Shop from our curated collection of high-quality products with fast shipping and excellent customer service.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/products">
                  <ShoppingBag className="mr-2 h-5 w-5" />
                  Shop Now
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/about">
                  Learn More
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="flex items-center justify-center w-12 h-12 mx-auto bg-primary/10 rounded-lg mb-4">
                <ShoppingBag className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold">1000+</h3>
              <p className="text-muted-foreground">Products Available</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-center w-12 h-12 mx-auto bg-accent/10 rounded-lg mb-4">
                <Users className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-2xl font-bold">50K+</h3>
              <p className="text-muted-foreground">Happy Customers</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-center w-12 h-12 mx-auto bg-secondary/10 rounded-lg mb-4">
                <Star className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="text-2xl font-bold">4.8</h3>
              <p className="text-muted-foreground">Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">Featured Products</h2>
              <p className="text-muted-foreground">Discover our top-rated products</p>
            </div>
            <Button variant="outline" asChild>
              <Link href="/dashboard">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <ProductGrid products={featuredProducts} />
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-16 bg-muted/30">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">New Arrivals</h2>
              <p className="text-muted-foreground">Check out our latest products</p>
            </div>
            <Button variant="outline" asChild>
              <Link href="/products?sort=newest">
                View All New
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <ProductGrid products={newProducts} />
        </div>
      </section>
    </div>
  )
}