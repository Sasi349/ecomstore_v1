"use client"

// import { useState } from "react"
import { useRouter } from "next/navigation"
import { LoginForm } from "@/components/forms/login-form"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { LoginFormData } from "@/lib/validations"

export default function LoginPage() {
  const router = useRouter()
//   const [error, setError] = useState<string>("")

  const handleLogin = async (data: LoginFormData): Promise<boolean> => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock authentication - accept any email/password for demo
      if (data.email && data.password) {
        // In a real app, you'd make an API call here
        console.log("Login successful", data)
        router.push("/dashboard")
        return true
      }
      
      return false
    } catch (error) {
      console.error("Login error:", error)
      return false
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted p-4">
      <div className="w-full max-w-md relative">
        {/* Theme Toggle */}
        <div className="absolute -top-12 right-0">
          <ThemeToggle />
        </div>

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-xl mb-4">
            E
          </div>
          <h1 className="text-3xl font-bold">EcomStore</h1>
        </div>

        <LoginForm onSubmit={handleLogin} />

        {/* Demo Credentials */}
        <div className="mt-6 p-4 bg-muted/50 rounded-lg">
          <h3 className="text-sm font-medium mb-2">Demo Credentials:</h3>
          <p className="text-xs text-muted-foreground">
            Email: demo@example.com<br />
            Password: password123
          </p>
        </div>
      </div>
    </div>
  )
}