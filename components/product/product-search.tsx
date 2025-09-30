"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Search, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ProductSearchProps {
  className?: string
  onSearch?: (query: string) => void
  placeholder?: string
  defaultValue?: string
}

export function ProductSearch({
  className,
  onSearch,
  placeholder = "Search products...",
  defaultValue = ""
}: ProductSearchProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [searchQuery, setSearchQuery] = useState(defaultValue || searchParams.get('search') || '')
  const [isFocused, setIsFocused] = useState(false)

  useEffect(() => {
    const query = searchParams.get('search')
    if (query) {
      setSearchQuery(query)
    }
  }, [searchParams])

  const handleSearch = () => {
    if (onSearch) {
      onSearch(searchQuery)
    } else {
      // Update URL with search query
      const params = new URLSearchParams(searchParams.toString())
      if (searchQuery.trim()) {
        params.set('search', searchQuery.trim())
      } else {
        params.delete('search')
      }
      router.push(`/dashboard?${params.toString()}`)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  const handleClear = () => {
    setSearchQuery('')
    if (onSearch) {
      onSearch('')
    } else {
      const params = new URLSearchParams(searchParams.toString())
      params.delete('search')
      router.push(`/dashboard?${params.toString()}`)
    }
  }

  return (
    <div className={cn("relative w-full", className)}>
      <div className={cn(
        "relative flex items-center transition-all duration-200",
        isFocused && "ring-2 ring-primary rounded-lg"
      )}>
        <Search className="absolute left-3 h-4 w-4 text-muted-foreground pointer-events-none z-10" />

        <Input
          type="text"
          placeholder={placeholder}
          value={searchQuery}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={cn(
            "pl-10 pr-20 h-11 w-full",
            "bg-white dark:bg-gray-800",
            "border-gray-200 dark:border-gray-700",
            "focus:border-transparent"
          )}
        />

        <div className="absolute right-2 flex items-center gap-1">
          {searchQuery && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={handleClear}
            >
              <X className="h-4 w-4" />
              <span className="sr-only">Clear search</span>
            </Button>
          )}

          <Button
            type="button"
            size="sm"
            onClick={handleSearch}
            className="h-7 px-3"
          >
            Search
          </Button>
        </div>
      </div>

      {/* Search suggestions (optional) */}
      {isFocused && searchQuery.length > 2 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto">
          <div className="p-2">
            <p className="text-xs text-muted-foreground px-3 py-2">
              Press Enter to search for &ldquo;{searchQuery}&rdquo;
            </p>
          </div>
        </div>
      )}
    </div>
  )
}