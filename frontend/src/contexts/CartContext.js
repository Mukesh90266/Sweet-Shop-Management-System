import React, { createContext, useContext, useState, useEffect } from 'react'
import toast from 'react-hot-toast'

const CartContext = createContext()

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('sweetShopCart')
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart))
      } catch (error) {
        console.error('Error loading cart from localStorage:', error)
      }
    }
  }, [])

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('sweetShopCart', JSON.stringify(cartItems))
  }, [cartItems])

  const addToCart = (sweet, quantity = 1) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === sweet.id)
      
      if (existingItem) {
        const newQuantity = existingItem.cartQuantity + quantity
        if (newQuantity > sweet.quantity) {
          toast.error(`Only ${sweet.quantity} items available in stock`)
          return prevItems
        }
        
        toast.success(`Updated ${sweet.name} quantity in cart`)
        return prevItems.map(item =>
          item.id === sweet.id
            ? { ...item, cartQuantity: newQuantity }
            : item
        )
      } else {
        if (quantity > sweet.quantity) {
          toast.error(`Only ${sweet.quantity} items available in stock`)
          return prevItems
        }
        
        toast.success(`${sweet.name} added to cart! 🛒`)
        return [...prevItems, { ...sweet, cartQuantity: quantity, stockQuantity: sweet.quantity }]
      }
    })
  }

  const removeFromCart = (sweetId) => {
    setCartItems(prevItems => {
      const item = prevItems.find(item => item.id === sweetId)
      if (item) {
        toast.success(`${item.name} removed from cart`)
      }
      return prevItems.filter(item => item.id !== sweetId)
    })
  }

  const updateQuantity = (sweetId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(sweetId)
      return
    }

    setCartItems(prevItems =>
      prevItems.map(item => {
        if (item.id === sweetId) {
          const maxStock = item.stockQuantity || item.quantity
          if (newQuantity > maxStock) {
            toast.error(`Only ${maxStock} items available in stock`)
            return item
          }
          return { ...item, cartQuantity: newQuantity }
        }
        return item
      })
    )
  }

  const clearCart = () => {
    setCartItems([])
    toast.success('Cart cleared')
  }

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * (item.cartQuantity || item.quantity)), 0)
  }

  const getCartItemsCount = () => {
    return cartItems.reduce((total, item) => total + (item.cartQuantity || item.quantity), 0)
  }

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen)
  }

  const value = {
    cartItems,
    isCartOpen,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartItemsCount,
    toggleCart,
    setIsCartOpen
  }

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}