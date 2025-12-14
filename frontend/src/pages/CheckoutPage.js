import React, { useState } from 'react'
import { useCart } from '../contexts/CartContext.js'
import { useAuth } from '../contexts/AuthContext.js'
import { Navigate, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { 
  CreditCard, 
  Smartphone, 
  Building2, 
  Wallet, 
  Shield, 
  CheckCircle,
  ArrowLeft,
  Lock,
  Globe,
  Truck,
  Calendar
} from 'lucide-react'

const CheckoutPage = () => {
  const { cartItems, getCartTotal, clearCart } = useCart()
  const { isAuthenticated, user } = useAuth()
  const navigate = useNavigate()
  
  const [selectedPayment, setSelectedPayment] = useState('')
  const [orderData, setOrderData] = useState({
    firstName: user?.name?.split(' ')[0] || '',
    lastName: user?.name?.split(' ')[1] || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    country: 'United States'
  })
  const [cardData, setCardData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: ''
  })
  const [processing, setProcessing] = useState(false)

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (cartItems.length === 0) {
    return <Navigate to="/dashboard" replace />
  }

  const paymentMethods = [
    {
      id: 'stripe',
      name: 'Credit/Debit Card',
      description: 'Visa, Mastercard, American Express',
      icon: CreditCard,
      color: 'from-blue-500 to-blue-600',
      popular: true
    },
    {
      id: 'paypal',
      name: 'PayPal',
      description: 'Pay with your PayPal account',
      icon: Wallet,
      color: 'from-blue-600 to-indigo-600'
    },
    {
      id: 'apple-pay',
      name: 'Apple Pay',
      description: 'Touch ID or Face ID',
      icon: Smartphone,
      color: 'from-gray-800 to-black'
    },
    {
      id: 'google-pay',
      name: 'Google Pay',
      description: 'Pay with Google',
      icon: Globe,
      color: 'from-green-500 to-blue-500'
    },
    {
      id: 'bank-transfer',
      name: 'Bank Transfer',
      description: 'Direct bank transfer',
      icon: Building2,
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 'crypto',
      name: 'Cryptocurrency',
      description: 'Bitcoin, Ethereum, USDC',
      icon: Shield,
      color: 'from-orange-500 to-yellow-500'
    },
    {
      id: 'cod',
      name: 'Cash on Delivery',
      description: 'Pay when you receive your order',
      icon: Truck,
      color: 'from-green-600 to-emerald-600',
      popular: false
    }
  ]

  const handleInputChange = (e) => {
    setOrderData({
      ...orderData,
      [e.target.name]: e.target.value
    })
  }

  const handleCardInputChange = (e) => {
    let value = e.target.value
    
    // Format card number with spaces
    if (e.target.name === 'cardNumber') {
      value = value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim()
      if (value.length > 19) value = value.substring(0, 19)
    }
    
    // Format expiry date
    if (e.target.name === 'expiryDate') {
      value = value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2')
      if (value.length > 5) value = value.substring(0, 5)
    }
    
    // Format CVV
    if (e.target.name === 'cvv') {
      value = value.replace(/\D/g, '')
      if (value.length > 4) value = value.substring(0, 4)
    }
    
    setCardData({
      ...cardData,
      [e.target.name]: value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Validate shipping information
    if (!orderData.firstName || !orderData.lastName || !orderData.email || !orderData.phone || 
        !orderData.address || !orderData.city || !orderData.zipCode) {
      toast.error('Please fill in all shipping details')
      return
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(orderData.email)) {
      toast.error('Please enter a valid email address')
      return
    }

    // Validate phone number (basic validation)
    if (orderData.phone.length < 10) {
      toast.error('Please enter a valid phone number')
      return
    }

    if (!selectedPayment) {
      toast.error('Please select a payment method')
      return
    }

    // Validate card details for Stripe
    if (selectedPayment === 'stripe') {
      if (!cardData.cardholderName || !cardData.cardNumber || !cardData.expiryDate || !cardData.cvv) {
        toast.error('Please fill in all card details')
        return
      }
      if (cardData.cardNumber.replace(/\s/g, '').length < 13) {
        toast.error('Please enter a valid card number')
        return
      }
      if (cardData.cvv.length < 3) {
        toast.error('Please enter a valid CVV')
        return
      }
    }

    setProcessing(true)

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Here you would integrate with actual payment gateways
      switch (selectedPayment) {
        case 'stripe':
          toast.success('Processing with Stripe...')
          break
        case 'paypal':
          toast.success('Redirecting to PayPal...')
          break
        case 'apple-pay':
          toast.success('Processing with Apple Pay...')
          break
        case 'google-pay':
          toast.success('Processing with Google Pay...')
          break
        case 'bank-transfer':
          toast.success('Bank transfer instructions sent to email')
          break
        case 'crypto':
          toast.success('Cryptocurrency payment initiated...')
          break
        case 'cod':
          toast.success('Order placed! Pay when delivered 📦')
          break
        default:
          toast.error('Payment method not supported')
          return
      }

      // Clear cart and redirect
      clearCart()
      toast.success('Order placed successfully! 🎉')
      navigate('/order-success')
      
    } catch (error) {
      toast.error('Payment failed. Please try again.')
    } finally {
      setProcessing(false)
    }
  }

  const subtotal = getCartTotal()
  const tax = subtotal * 0.08 // 8% tax
  const shipping = subtotal > 50 ? 0 : 5.99
  const total = subtotal + tax + shipping

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-8">
          <button
            onClick={() => navigate('/dashboard')}
            className="p-2 text-gray-600 hover:text-gray-800 rounded-full hover:bg-white/50"
          >
            <ArrowLeft className="h-6 w-6" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Checkout</h1>
            <p className="text-gray-600">Complete your sweet order</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Forms */}
          <div className="space-y-6">
            {/* Shipping Information */}
            <div className="glass rounded-2xl p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                Shipping Information
                <span className="text-sm font-normal text-gray-500 ml-2">(All fields required)</span>
              </h2>
              <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First Name *"
                    value={orderData.firstName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                    required
                  />
                </div>
                <div>
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name *"
                    value={orderData.lastName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address *"
                    value={orderData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number *"
                    value={orderData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <input
                    type="text"
                    name="address"
                    placeholder="Street Address *"
                    value={orderData.address}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                    required
                  />
                </div>
                <div>
                  <input
                    type="text"
                    name="city"
                    placeholder="City *"
                    value={orderData.city}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                    required
                  />
                </div>
                <div>
                  <input
                    type="text"
                    name="zipCode"
                    placeholder="ZIP Code *"
                    value={orderData.zipCode}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                    required
                  />
                </div>
              </form>
              <p className="text-xs text-gray-500 mt-2">* Required fields</p>
            </div>

            {/* Payment Methods */}
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Lock className="h-5 w-5 text-green-600" />
                <h2 className="text-xl font-bold text-gray-800">Payment Method</h2>
                <span className="text-sm text-green-600 font-medium">Secure</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {paymentMethods.map((method) => {
                  const Icon = method.icon
                  return (
                    <div
                      key={method.id}
                      onClick={() => setSelectedPayment(method.id)}
                      className={`relative p-4 border-2 rounded-xl cursor-pointer transition-all ${
                        selectedPayment === method.id
                          ? 'border-purple-500 bg-purple-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {method.popular && (
                        <span className="absolute -top-2 -right-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs px-2 py-1 rounded-full">
                          Popular
                        </span>
                      )}
                      
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 bg-gradient-to-r ${method.color} rounded-lg`}>
                          <Icon className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-800">{method.name}</h3>
                          <p className="text-sm text-gray-600">{method.description}</p>
                        </div>
                      </div>
                      
                      {selectedPayment === method.id && (
                        <CheckCircle className="absolute top-2 right-2 h-5 w-5 text-purple-600" />
                      )}
                    </div>
                  )
                })}
              </div>

              {/* Card Details Form */}
              {selectedPayment === 'stripe' && (
                <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center space-x-2">
                    <CreditCard className="h-5 w-5 text-blue-600" />
                    <span>Card Details</span>
                  </h3>
                  <div className="grid grid-cols-1 gap-4">
                    <input
                      type="text"
                      name="cardholderName"
                      placeholder="Cardholder Name"
                      value={cardData.cardholderName}
                      onChange={handleCardInputChange}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                    <input
                      type="text"
                      name="cardNumber"
                      placeholder="1234 5678 9012 3456"
                      value={cardData.cardNumber}
                      onChange={handleCardInputChange}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        name="expiryDate"
                        placeholder="MM/YY"
                        value={cardData.expiryDate}
                        onChange={handleCardInputChange}
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                      <input
                        type="text"
                        name="cvv"
                        placeholder="CVV"
                        value={cardData.cvv}
                        onChange={handleCardInputChange}
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* COD Information */}
              {selectedPayment === 'cod' && (
                <div className="mt-6 p-4 bg-green-50 rounded-xl border border-green-200">
                  <div className="flex items-center space-x-2 mb-3">
                    <Truck className="h-5 w-5 text-green-600" />
                    <h3 className="text-lg font-semibold text-gray-800">Cash on Delivery</h3>
                  </div>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-green-600" />
                      <span>Delivery within 2-3 business days</span>
                    </div>
                    <p>• Pay in cash when your order is delivered</p>
                    <p>• No additional charges for COD</p>
                    <p>• Please keep exact change ready</p>
                  </div>
                </div>
              )}

              {/* Other Payment Info */}
              {selectedPayment && !['stripe', 'cod'].includes(selectedPayment) && (
                <div className="mt-6 p-4 bg-gray-50 rounded-xl border border-gray-200">
                  <p className="text-sm text-gray-600">
                    You will be redirected to {paymentMethods.find(p => p.id === selectedPayment)?.name} to complete your payment securely.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="space-y-6">
            {/* Order Summary */}
            <div className="glass rounded-2xl p-6 sticky top-8">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Order Summary</h2>
              
              {/* Items */}
              <div className="space-y-3 mb-6">
                {cartItems.map(item => (
                  <div key={item.id} className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-pink-200 to-purple-200 rounded-lg flex items-center justify-center overflow-hidden">
                      {item.image_url ? (
                        <img 
                          src={item.image_url} 
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-lg">🍭</span>
                      )}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-800">{item.name}</h4>
                      <p className="text-sm text-gray-600">Qty: {item.cartQuantity || item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-gray-800">
                        ${(item.price * (item.cartQuantity || item.quantity)).toFixed(2)}
                      </div>
                      <div className="text-sm text-gray-600">
                        ₹{((item.price * (item.cartQuantity || item.quantity)) * 83.12).toFixed(0)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="border-t border-gray-200 pt-4 space-y-2">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <div className="text-right">
                    <div>${subtotal.toFixed(2)}</div>
                    <div className="text-xs">₹{(subtotal * 83.12).toFixed(0)}</div>
                  </div>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax</span>
                  <div className="text-right">
                    <div>${tax.toFixed(2)}</div>
                    <div className="text-xs">₹{(tax * 83.12).toFixed(0)}</div>
                  </div>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <div className="text-right">
                    <div>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</div>
                    {shipping > 0 && <div className="text-xs">₹{(shipping * 83.12).toFixed(0)}</div>}
                  </div>
                </div>
                <div className="flex justify-between text-lg font-bold text-gray-800 pt-2 border-t border-gray-200">
                  <span>Total</span>
                  <div className="text-right">
                    <div>${total.toFixed(2)}</div>
                    <div className="text-sm text-purple-600">₹{(total * 83.12).toFixed(0)}</div>
                  </div>
                </div>
              </div>

              {/* Place Order Button */}
              <button
                onClick={handleSubmit}
                disabled={processing || !selectedPayment || !orderData.firstName || !orderData.lastName || 
                         !orderData.email || !orderData.phone || !orderData.address || !orderData.city || !orderData.zipCode}
                className="w-full mt-6 py-3 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-xl font-semibold btn-hover disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {processing ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                ) : (
                  <>
                    <Lock className="h-5 w-5" />
                    <span>Place Order - ${total.toFixed(2)} / ₹{(total * 83.12).toFixed(0)}</span>
                  </>
                )}
              </button>

              {(!selectedPayment || !orderData.firstName || !orderData.lastName || 
                !orderData.email || !orderData.phone || !orderData.address || !orderData.city || !orderData.zipCode) && (
                <p className="text-xs text-gray-500 text-center mt-2">
                  Please complete all required fields and select a payment method
                </p>
              )}

              <p className="text-xs text-gray-500 text-center mt-3">
                Your payment information is encrypted and secure
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CheckoutPage