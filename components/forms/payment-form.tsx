"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { paymentSchema, type PaymentFormData } from "@/lib/validations"
import { CreditCard, Lock } from "lucide-react"
import { cn } from "@/lib/utils"

interface PaymentFormProps {
  onSubmit: (data: PaymentFormData) => Promise<boolean>
  isLoading?: boolean
}

export function PaymentForm({ onSubmit, isLoading = false }: PaymentFormProps) {
  const [cardType, setCardType] = useState<'visa' | 'mastercard' | 'amex' | 'unknown'>('unknown')

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue
  } = useForm<PaymentFormData>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      billingAddress: {
        country: 'United States'
      }
    }
  })

  const cardNumber = watch('cardNumber')

  // FIXED: Format card number without causing cursor jump
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target
    const value = input.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
    const cursorPosition = input.selectionStart || 0
    const previousValue = cardNumber || ''
    const previousLength = previousValue.replace(/\s+/g, '').length

    // Format the value
    const matches = value.match(/.{1,4}/g)
    const formatted = matches ? matches.join(' ') : ''

    // Detect card type
    if (value.match(/^4/)) setCardType('visa')
    else if (value.match(/^5[1-5]/)) setCardType('mastercard')
    else if (value.match(/^3[47]/)) setCardType('amex')
    else setCardType('unknown')

    // Set the formatted value
    setValue('cardNumber', formatted, { shouldValidate: true })

    // Calculate new cursor position
    setTimeout(() => {
      const currentLength = value.length
      const diff = currentLength - previousLength

      if (diff > 0) {
        // Adding characters
        const spacesBeforeCursor = formatted.substring(0, cursorPosition).split(' ').length - 1
        const newPosition = cursorPosition + spacesBeforeCursor
        input.setSelectionRange(newPosition, newPosition)
      } else {
        // Removing characters
        input.setSelectionRange(cursorPosition, cursorPosition)
      }
    }, 0)
  }

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '')
    let formatted = value

    if (value.length >= 2) {
      formatted = value.substring(0, 2) + '/' + value.substring(2, 4)
    }

    setValue('expiryDate', formatted, { shouldValidate: true })
  }

  return (
    <Card className=" dark:bg-gray-800  dark:border-gray-700">
      <CardHeader>
        <CardTitle className="flex items-center">
          <CreditCard className="mr-2 h-5 w-5" />
          Payment Information
        </CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Card Information */}
          <div className="space-y-4">
            <h3 className="font-semibold">Card Details</h3>

            {/* Card Number - FIXED */}
            <div className="space-y-2">
              <label htmlFor="cardNumber" className="text-sm font-medium">
                Card Number
              </label>
              <div className="relative">
                <Input
                  id="cardNumber"
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  {...register("cardNumber")}
                  onChange={handleCardNumberChange}
                  className={cn(
                    errors.cardNumber && "border-destructive",
                    "pr-12 bg-gray-900"
                  )}
                  maxLength={19}
                  autoComplete="cc-number"
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  {cardType === 'visa' && (
                    <span className="text-xs font-bold text-blue-600 dark:text-blue-400">VISA</span>
                  )}
                  {cardType === 'mastercard' && (
                    <span className="text-xs font-bold text-red-600 dark:text-red-400">MC</span>
                  )}
                  {cardType === 'amex' && (
                    <span className="text-xs font-bold text-green-600 dark:text-green-400">AMEX</span>
                  )}
                  {cardType === 'unknown' && (
                    <CreditCard className="h-4 w-4 text-muted-foreground" />
                  )}
                </div>
              </div>
              {errors.cardNumber && (
                <p className="text-sm text-destructive">{errors.cardNumber.message}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Expiry Date */}
              <div className="space-y-2">
                <label htmlFor="expiryDate" className="text-sm font-medium">
                  Expiry Date
                </label>
                <Input
                  id="expiryDate"
                  type="text"
                  placeholder="MM/YY"
                  {...register("expiryDate")}
                  onChange={handleExpiryChange}
                  className={cn(
                    errors.expiryDate && "border-destructive",
                    " bg-gray-900"
                  )}
                  maxLength={5}
                  autoComplete="cc-exp"
                />
                {errors.expiryDate && (
                  <p className="text-sm text-destructive">{errors.expiryDate.message}</p>
                )}
              </div>

              {/* CVV */}
              <div className="space-y-2">
                <label htmlFor="cvv" className="text-sm font-medium">
                  CVV
                </label>
                <Input
                  id="cvv"
                  type="text"
                  placeholder="123"
                  {...register("cvv")}
                  className={cn(
                    errors.cvv && "border-destructive",
                    " bg-gray-900"
                  )}
                  maxLength={4}
                  autoComplete="cc-csc"
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    const value = e.target.value.replace(/\D/g, '')
                    setValue('cvv', value, { shouldValidate: true })
                  }}
                />
                {errors.cvv && (
                  <p className="text-sm text-destructive">{errors.cvv.message}</p>
                )}
              </div>
            </div>

            {/* Cardholder Name */}
            <div className="space-y-2">
              <label htmlFor="cardholderName" className="text-sm font-medium">
                Cardholder Name
              </label>
              <Input
                id="cardholderName"
                type="text"
                placeholder="John Doe"
                {...register("cardholderName")}
                className={cn(
                  errors.cardholderName && "border-destructive",
                  " bg-gray-900"
                )}
                autoComplete="cc-name"
              />
              {errors.cardholderName && (
                <p className="text-sm text-destructive">{errors.cardholderName.message}</p>
              )}
            </div>
          </div>

          {/* Billing Address */}
          <div className="space-y-4">
            <h3 className="font-semibold">Billing Address</h3>

            <div className="space-y-2">
              <label htmlFor="street" className="text-sm font-medium">
                Street Address
              </label>
              <Input
                id="street"
                type="text"
                placeholder="123 Main Street"
                {...register("billingAddress.street")}
                className={cn(
                  errors.billingAddress?.street && "border-destructive",
                  " bg-gray-900"
                )}
              />
              {errors.billingAddress?.street && (
                <p className="text-sm text-destructive">{errors.billingAddress.street.message}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="city" className="text-sm font-medium">
                  City
                </label>
                <Input
                  id="city"
                  type="text"
                  placeholder="New York"
                  {...register("billingAddress.city")}
                  className={cn(
                    errors.billingAddress?.city && "border-destructive",
                    " bg-gray-900"
                  )}
                />
                {errors.billingAddress?.city && (
                  <p className="text-sm text-destructive">{errors.billingAddress.city.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <label htmlFor="state" className="text-sm font-medium">
                  State
                </label>
                <Input
                  id="state"
                  type="text"
                  placeholder="NY"
                  {...register("billingAddress.state")}
                  className={cn(
                    errors.billingAddress?.state && "border-destructive",
                    " bg-gray-900"
                  )}
                />
                {errors.billingAddress?.state && (
                  <p className="text-sm text-destructive">{errors.billingAddress.state.message}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="zipCode" className="text-sm font-medium">
                  ZIP Code
                </label>
                <Input
                  id="zipCode"
                  type="text"
                  placeholder="10001"
                  {...register("billingAddress.zipCode")}
                  className={cn(
                    errors.billingAddress?.zipCode && "border-destructive",
                    " bg-gray-900"
                  )}
                />
                {errors.billingAddress?.zipCode && (
                  <p className="text-sm text-destructive">{errors.billingAddress.zipCode.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <label htmlFor="country" className="text-sm font-medium">
                  Country
                </label>
                <Input
                  id="country"
                  {...register("billingAddress.country")}
                  className={cn(
                    errors.billingAddress?.country && "border-destructive",
                    " bg-gray-900"
                  )}
                  readOnly
                />
              </div>
            </div>
          </div>

          {/* Security Notice */}
          <div className="flex items-center gap-2 p-3 bg-blue-900/20 rounded-lg border  ">
            <Lock className="h-4 w-4 text-blue-300 dark:text-blue-400" />
            <span className="text-sm text-white ">
              Your payment information is secure and encrypted
            </span>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full"
            size="lg"
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="flex items-center">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                Processing Payment...
              </div>
            ) : (
              <>
                <Lock className="mr-2 h-4 w-4" />
                Complete Payment
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}