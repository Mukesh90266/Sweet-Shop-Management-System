import React, { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext.js'
import { useCart } from '../contexts/CartContext.js'
import { Navigate } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'
import { formatPriceDisplay } from '../utils/currency.js'
import { Search, ShoppingCart, Star, Filter, Grid, List, Heart, Sparkles } from 'lucide-react'

const DashboardPage = () => {
  const { isAuthenticated } = useAuth()
  const { addToCart } = useCart()
  const [sweets, setSweets] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [priceRange, setPriceRange] = useState({ min: '', max: '' })
  const [viewMode, setViewMode] = useState('grid')
  const [favorites, setFavorites] = useState(new Set())

  useEffect(() => {
    fetchSweets()
  }, [])

  const fetchSweets = async () => {
    try {
      const response = await axios.get('/api/sweets')
      setSweets(response.data)
    } catch (error) {
      toast.error('Failed to fetch sweets')
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = (sweet) => {
    addToCart(sweet, 1)
  }

  const toggleFavorite = (sweetId) => {
    const newFavorites = new Set(favorites)
    if (newFavorites.has(sweetId)) {
      newFavorites.delete(sweetId)
      toast.success('Removed from favorites')
    } else {
      newFavorites.add(sweetId)
      toast.success('Added to favorites ❤️')
    }
    setFavorites(newFavorites)
  }

  const filteredSweets = sweets.filter(sweet => {
    const matchesSearch = sweet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         sweet.category.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = !categoryFilter || sweet.category === categoryFilter
    const matchesPrice = (!priceRange.min || sweet.price >= parseFloat(priceRange.min)) &&
                        (!priceRange.max || sweet.price <= parseFloat(priceRange.max))
    
    return matchesSearch && matchesCategory && matchesPrice
  })

  const categories = [...new Set(sweets.map(sweet => sweet.category))]

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading delicious sweets...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-slide-up">
          <div className="inline-flex p-3 bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl mb-4">
            <Sparkles className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Sweet <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Collection</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our handpicked selection of premium sweets and treats
          </p>
        </div>
        
        {/* Filters */}
        <div className="glass rounded-2xl p-6 mb-8 animate-slide-up">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-500" />
              <span className="font-semibold text-gray-700">Filters</span>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-purple-100 text-purple-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                <Grid className="h-5 w-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-purple-100 text-purple-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                <List className="h-5 w-5" />
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="h-5 w-5 text-gray-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Search sweets..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full px-3 py-2 bg-white/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
            
            <input
              type="number"
              placeholder="Min Price"
              value={priceRange.min}
              onChange={(e) => setPriceRange({...priceRange, min: e.target.value})}
              className="w-full px-3 py-2 bg-white/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
            
            <input
              type="number"
              placeholder="Max Price"
              value={priceRange.max}
              onChange={(e) => setPriceRange({...priceRange, max: e.target.value})}
              className="w-full px-3 py-2 bg-white/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6 animate-slide-up">
          <p className="text-gray-600">
            Showing <span className="font-semibold text-purple-600">{filteredSweets.length}</span> delicious treats
          </p>
        </div>

        {/* Sweets Grid */}
        <div className={`${viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' : 'space-y-4'} animate-slide-up`}>
          {filteredSweets.map((sweet, index) => (
            <SweetCard 
              key={sweet.id} 
              sweet={sweet} 
              onAddToCart={handleAddToCart}
              onToggleFavorite={toggleFavorite}
              isFavorite={favorites.has(sweet.id)}
              viewMode={viewMode}
              delay={index * 50}
            />
          ))}
        </div>

        {filteredSweets.length === 0 && (
          <div className="text-center py-16 animate-slide-up">
            <div className="w-24 h-24 bg-gradient-to-r from-pink-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-12 w-12 text-gray-400" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-2">No sweets found</h3>
            <p className="text-gray-600">Try adjusting your search criteria</p>
          </div>
        )}

        {/* Cart Summary */}
        <CartSummary />
      </div>
    </div>
  )
}

const CartSummary = () => {
  const { cartItems, getCartTotal, getCartItemsCount, toggleCart } = useCart()

  if (cartItems.length === 0) return null

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-40 animate-slide-up">
      <div className="glass rounded-2xl p-4 shadow-2xl border border-white/20 max-w-sm w-full mx-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
              <ShoppingCart className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="font-semibold text-gray-800">
                {getCartItemsCount()} {getCartItemsCount() === 1 ? 'item' : 'items'}
              </p>
              <div className="text-sm text-gray-600">
                <div>Total: ${getCartTotal().toFixed(2)}</div>
                <div>₹{(getCartTotal() * 83.12).toFixed(0)}</div>
              </div>
            </div>
          </div>
          <button
            onClick={toggleCart}
            className="px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-xl font-medium btn-hover text-sm"
          >
            View Cart
          </button>
        </div>
      </div>
    </div>
  )
}

const SweetCard = ({ sweet, onAddToCart, onToggleFavorite, isFavorite, viewMode, delay }) => {
  if (viewMode === 'list') {
    return (
      <div 
        className="glass rounded-2xl p-6 card-hover animate-slide-up flex items-center space-x-6"
        style={{ animationDelay: `${delay}ms` }}
      >
        <div className="w-20 h-20 bg-gradient-to-r from-pink-200 to-purple-200 rounded-xl flex items-center justify-center overflow-hidden">
          {sweet.image_url ? (
            <img 
              src={sweet.image_url} 
              alt={sweet.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = 'none'
                e.target.nextSibling.style.display = 'flex'
              }}
            />
          ) : null}
          <span className="text-2xl" style={{ display: sweet.image_url ? 'none' : 'flex' }}>🍭</span>
        </div>
        <div className="flex-1">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-xl font-bold text-gray-800">{sweet.name}</h3>
            <button
              onClick={() => onToggleFavorite(sweet.id)}
              className={`p-2 rounded-full transition-colors ${isFavorite ? 'text-red-500' : 'text-gray-400 hover:text-red-500'}`}
            >
              <Heart className={`h-5 w-5 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
          </div>
          <p className="text-purple-600 font-medium mb-2">{sweet.category}</p>
          <div className="flex items-center justify-between">
            <div className="text-right">
              <div className="text-xl font-bold text-gray-800">${sweet.price}</div>
              <div className="text-sm text-purple-600">₹{(sweet.price * 83.12).toFixed(0)}</div>
            </div>
            <div className="flex items-center space-x-4">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                sweet.quantity > 0 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-red-100 text-red-800'
              }`}>
                {sweet.quantity > 0 ? `${sweet.quantity} in stock` : 'Out of stock'}
              </span>
              <button
                onClick={() => onAddToCart(sweet)}
                disabled={sweet.quantity === 0}
                className={`px-6 py-2 rounded-xl font-medium transition-all ${
                  sweet.quantity > 0
                    ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white btn-hover'
                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}
              >
                {sweet.quantity > 0 ? 'Add to Cart' : 'Out of Stock'}
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div 
      className="glass rounded-2xl overflow-hidden card-hover animate-slide-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Image */}
      <div className="h-48 bg-gradient-to-br from-pink-200 via-purple-200 to-indigo-200 flex items-center justify-center relative overflow-hidden">
        {sweet.image_url ? (
          <img 
            src={sweet.image_url} 
            alt={sweet.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              console.log(`Image failed to load for ${sweet.name}: ${sweet.image_url}`)
              e.target.style.display = 'none'
              e.target.nextSibling.style.display = 'flex'
            }}
          />
        ) : null}
        <span className="text-6xl" style={{ display: sweet.image_url ? 'none' : 'flex' }}>🍭</span>
        <button
          onClick={() => onToggleFavorite(sweet.id)}
          className={`absolute top-4 right-4 p-2 rounded-full bg-white/80 transition-colors ${
            isFavorite ? 'text-red-500' : 'text-gray-400 hover:text-red-500'
          }`}
        >
          <Heart className={`h-5 w-5 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
      </div>
      
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-bold text-gray-800">{sweet.name}</h3>
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="text-sm text-gray-600">4.5</span>
          </div>
        </div>
        
        <p className="text-purple-600 font-medium text-sm mb-3">{sweet.category}</p>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {sweet.description || 'A delicious sweet treat that will satisfy your cravings'}
        </p>
        
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              ${sweet.price}
            </div>
            <div className="text-sm text-purple-600 font-medium">
              ₹{(sweet.price * 83.12).toFixed(0)}
            </div>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
            sweet.quantity > 0 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          }`}>
            {sweet.quantity > 0 ? `${sweet.quantity} left` : 'Sold out'}
          </span>
        </div>
        
        <button
          onClick={() => onAddToCart(sweet)}
          disabled={sweet.quantity === 0}
          className={`w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-xl font-medium transition-all ${
            sweet.quantity > 0
              ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white btn-hover'
              : 'bg-gray-200 text-gray-500 cursor-not-allowed'
          }`}
        >
          <ShoppingCart className="h-4 w-4" />
          <span>{sweet.quantity > 0 ? 'Add to Cart' : 'Out of Stock'}</span>
        </button>
      </div>
    </div>
  )
}

export default DashboardPage