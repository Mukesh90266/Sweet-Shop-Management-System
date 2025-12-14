import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../contexts/CartContext.js'
import { X, Plus, Minus, Trash2, ShoppingBag, CreditCard } from 'lucide-react'

const Cart = () => {
  const navigate = useNavigate()
  const { 
    cartItems, 
    isCartOpen, 
    toggleCart, 
    removeFromCart, 
    updateQuantity, 
    clearCart, 
    getCartTotal 
  } = useCart()

  if (!isCartOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={toggleCart}
      />
      
      {/* Cart Panel */}
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="h-6 w-6 text-purple-600" />
              <h2 className="text-xl font-bold text-gray-800">Shopping Cart</h2>
              {cartItems.length > 0 && (
                <span className="bg-purple-100 text-purple-600 text-sm font-medium px-2 py-1 rounded-full">
                  {cartItems.length}
                </span>
              )}
            </div>
            <button
              onClick={toggleCart}
              className="p-2 text-gray-500 hover:text-gray-700 rounded-full hover:bg-gray-100"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {cartItems.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-gradient-to-r from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ShoppingBag className="h-12 w-12 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Your cart is empty</h3>
                <p className="text-gray-600">Add some delicious sweets to get started!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {cartItems.map(item => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onUpdateQuantity={updateQuantity}
                    onRemove={removeFromCart}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {cartItems.length > 0 && (
            <div className="border-t border-gray-200 p-6 space-y-4">
              {/* Total */}
              <div className="flex items-center justify-between text-lg font-bold">
                <span>Total:</span>
                <div className="text-right">
                  <div className="text-purple-600">${getCartTotal().toFixed(2)}</div>
                  <div className="text-sm text-gray-600">₹{(getCartTotal() * 83.12).toFixed(0)}</div>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                <button
                  onClick={() => {
                    toggleCart()
                    navigate('/checkout')
                  }}
                  className="w-full flex items-center justify-center space-x-2 py-3 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-xl font-semibold btn-hover"
                >
                  <CreditCard className="h-5 w-5" />
                  <span>Proceed to Checkout</span>
                </button>
                
                <button
                  onClick={clearCart}
                  className="w-full py-2 text-gray-600 hover:text-red-600 font-medium transition-colors"
                >
                  Clear Cart
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  return (
    <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl">
      {/* Image */}
      <div className="w-16 h-16 bg-gradient-to-br from-pink-200 to-purple-200 rounded-lg flex items-center justify-center overflow-hidden">
        {item.image_url ? (
          <img 
            src={item.image_url} 
            alt={item.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-2xl">🍭</span>
        )}
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-gray-800 truncate">{item.name}</h4>
        <p className="text-sm text-gray-600">{item.category}</p>
        <div>
          <p className="text-lg font-bold text-purple-600">${item.price}</p>
          <p className="text-sm text-gray-600">₹{(item.price * 83.12).toFixed(0)}</p>
        </div>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center space-x-2">
        <button
          onClick={() => onUpdateQuantity(item.id, (item.cartQuantity || item.quantity) - 1)}
          className="p-1 text-gray-500 hover:text-gray-700 rounded"
        >
          <Minus className="h-4 w-4" />
        </button>
        
        <span className="w-8 text-center font-semibold">{item.cartQuantity || item.quantity}</span>
        
        <button
          onClick={() => onUpdateQuantity(item.id, (item.cartQuantity || item.quantity) + 1)}
          className="p-1 text-gray-500 hover:text-gray-700 rounded"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      {/* Remove Button */}
      <button
        onClick={() => onRemove(item.id)}
        className="p-2 text-gray-400 hover:text-red-600 rounded-full hover:bg-red-50"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  )
}

export default Cart