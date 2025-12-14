import React from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle, Package, Clock, Home, ShoppingBag } from 'lucide-react'

const OrderSuccessPage = () => {
  const orderNumber = Math.random().toString(36).substr(2, 9).toUpperCase()

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50">
      <div className="max-w-md w-full text-center">
        {/* Success Animation */}
        <div className="mb-8 animate-slide-up">
          <div className="w-24 h-24 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
            <CheckCircle className="h-12 w-12 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Order Placed Successfully!</h1>
          <p className="text-gray-600 text-lg">Thank you for your sweet order 🍭</p>
        </div>

        {/* Order Details */}
        <div className="glass rounded-2xl p-6 mb-8 animate-slide-up">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Order Details</h2>
          <div className="space-y-3 text-left">
            <div className="flex justify-between">
              <span className="text-gray-600">Order Number:</span>
              <span className="font-semibold text-gray-800">#{orderNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Status:</span>
              <span className="text-green-600 font-semibold">Confirmed</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Estimated Delivery:</span>
              <span className="font-semibold text-gray-800">2-3 business days</span>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="glass rounded-2xl p-6 mb-8 animate-slide-up">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">What's Next?</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3 text-left">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <Package className="h-4 w-4 text-blue-600" />
              </div>
              <span className="text-gray-700">We're preparing your order</span>
            </div>
            <div className="flex items-center space-x-3 text-left">
              <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                <Clock className="h-4 w-4 text-yellow-600" />
              </div>
              <span className="text-gray-700">You'll receive tracking information via email</span>
            </div>
            <div className="flex items-center space-x-3 text-left">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="h-4 w-4 text-green-600" />
              </div>
              <span className="text-gray-700">Enjoy your delicious sweets!</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 animate-slide-up">
          <Link
            to="/dashboard"
            className="w-full flex items-center justify-center space-x-2 py-3 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-xl font-semibold btn-hover"
          >
            <ShoppingBag className="h-5 w-5" />
            <span>Continue Shopping</span>
          </Link>
          
          <Link
            to="/"
            className="w-full flex items-center justify-center space-x-2 py-3 bg-white text-gray-700 rounded-xl font-semibold border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            <Home className="h-5 w-5" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Contact Info */}
        <div className="mt-8 text-center animate-slide-up">
          <p className="text-sm text-gray-500">
            Need help? Contact us at{' '}
            <a href="mailto:support@sweetshop.com" className="text-purple-600 hover:text-purple-700">
              support@sweetshop.com
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default OrderSuccessPage