import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext.js'
import { useCart } from '../contexts/CartContext.js'
import axios from 'axios'
import toast from 'react-hot-toast'
import { ShoppingBag, Star, Users, Award, ArrowRight, Sparkles, Heart, Gift } from 'lucide-react'

const HomePage = () => {
  const { isAuthenticated } = useAuth()

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50">
        {/* Background Sweet Images */}
        <div className="absolute inset-0 overflow-hidden opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop&crop=center" 
            alt="Sweet Background" 
            className="absolute top-10 right-10 w-32 h-24 object-cover rounded-2xl animate-pulse"
          />
          <img 
            src="https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400&h=300&fit=crop&crop=center" 
            alt="Sweet Background" 
            className="absolute bottom-20 left-10 w-28 h-20 object-cover rounded-2xl animate-pulse"
            style={{ animationDelay: '1s' }}
          />
        </div>
        
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            {/* Floating elements */}
            <div className="absolute top-10 left-10 animate-bounce">
              <div className="w-16 h-16 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full opacity-20"></div>
            </div>
            <div className="absolute top-20 right-20 animate-pulse">
              <Sparkles className="h-8 w-8 text-purple-400" />
            </div>
            <div className="absolute bottom-10 left-1/4 animate-bounce delay-300">
              <Heart className="h-6 w-6 text-pink-400" />
            </div>

            {/* Main content */}
            <div className="relative z-10">
              <div className="mb-8 animate-slide-up">
                <div className="inline-flex items-center justify-center p-4 bg-gradient-to-r from-pink-500 to-purple-600 rounded-3xl mb-6 shadow-2xl">
                  <ShoppingBag className="h-12 w-12 text-white" />
                </div>
                
                {/* Sweet Images Row */}
                <div className="flex justify-center items-center space-x-3 mb-6">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center shadow-lg animate-bounce" style={{ animationDelay: '0ms' }}>
                    <span className="text-xl">🧁</span>
                  </div>
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-pink-400 to-red-500 flex items-center justify-center shadow-lg animate-bounce" style={{ animationDelay: '100ms' }}>
                    <span className="text-2xl">🍫</span>
                  </div>
                  <div className="w-20 h-20 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center shadow-lg animate-bounce" style={{ animationDelay: '200ms' }}>
                    <span className="text-3xl">🍭</span>
                  </div>
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-green-400 to-blue-500 flex items-center justify-center shadow-lg animate-bounce" style={{ animationDelay: '300ms' }}>
                    <span className="text-2xl">🍪</span>
                  </div>
                  <div className="w-14 h-14 rounded-full bg-gradient-to-r from-purple-400 to-pink-500 flex items-center justify-center shadow-lg animate-bounce" style={{ animationDelay: '400ms' }}>
                    <span className="text-xl">🎂</span>
                  </div>
                </div>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up">
                <span className="bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                  Sweet Dreams
                </span>
                <br />
                <span className="text-gray-800">Come True</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed animate-slide-up">
                Discover the finest collection of handcrafted sweets and treats. 
                From traditional favorites to modern delights, every bite is a journey to happiness.
              </p>
              
              {!isAuthenticated ? (
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up">
                  <Link
                    to="/register"
                    className="group px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-2xl text-lg font-semibold btn-hover flex items-center space-x-2 shadow-xl"
                  >
                    <span>Start Your Journey</span>
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link
                    to="/login"
                    className="px-8 py-4 bg-white/80 text-gray-800 rounded-2xl text-lg font-semibold btn-hover border border-gray-200 shadow-lg"
                  >
                    Sign In
                  </Link>
                </div>
              ) : (
                <Link
                  to="/dashboard"
                  className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-2xl text-lg font-semibold btn-hover shadow-xl animate-slide-up"
                >
                  <span>Explore Sweets</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Why Choose <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Sweet Shop?</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're committed to bringing you the best sweet experience with premium quality products and exceptional service.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={Star}
              title="Premium Quality"
              description="All our sweets are made with the finest ingredients and traditional recipes passed down through generations."
              gradient="from-yellow-400 to-orange-500"
              delay="0"
            />
            <FeatureCard
              icon={Users}
              title="Customer Focused"
              description="We prioritize customer satisfaction and provide excellent support with personalized recommendations."
              gradient="from-blue-400 to-purple-500"
              delay="100"
            />
            <FeatureCard
              icon={Award}
              title="Award Winning"
              description="Recognized for excellence in taste and quality by food critics and loved by thousands of customers."
              gradient="from-green-400 to-blue-500"
              delay="200"
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-pink-500 to-purple-600">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <StatCard number="10K+" label="Happy Customers" />
            <StatCard number="500+" label="Sweet Varieties" />
            <StatCard number="50+" label="Awards Won" />
            <StatCard number="24/7" label="Support" />
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Sweet <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Categories</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore our diverse collection of sweets from different cultures and traditions
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <CategoryCard
              name="Traditional Indian"
              description="Rasgulla, Laddu, Barfi"
              image="https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=100&h=100&fit=crop&crop=center"
              gradient="from-orange-400 to-red-500"
            />
            <CategoryCard
              name="Chocolates"
              description="Truffles, Bars, Fudge"
              image="https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=100&h=100&fit=crop&crop=center"
              gradient="from-amber-600 to-orange-600"
            />
            <CategoryCard
              name="International"
              description="Macarons, Baklava, Mochi"
              image="https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=100&h=100&fit=crop&crop=center"
              gradient="from-blue-500 to-purple-600"
            />
            <CategoryCard
              name="Cookies & Cakes"
              description="Fresh Baked Delights"
              image="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=100&h=100&fit=crop&crop=center"
              gradient="from-green-400 to-blue-500"
            />
          </div>
        </div>
      </section>

      {/* Featured Sweets Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Featured <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Sweets</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our most popular and delicious treats from around the world
            </p>
          </div>

          <FeaturedSweets />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-3xl p-12 shadow-xl">
            <Gift className="h-16 w-16 text-pink-500 mx-auto mb-6" />
            <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              Ready to Satisfy Your Sweet Tooth?
            </h3>
            <p className="text-xl text-gray-600 mb-8">
              Join thousands of satisfied customers and discover your new favorite treats today.
            </p>
            {!isAuthenticated && (
              <Link
                to="/register"
                className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-2xl text-lg font-semibold btn-hover shadow-xl"
              >
                <span>Get Started Now</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

const FeatureCard = ({ icon: Icon, title, description, gradient, delay }) => (
  <div 
    className={`card-hover bg-white rounded-3xl p-8 shadow-xl animate-slide-up`}
    style={{ animationDelay: `${delay}ms` }}
  >
    <div className={`inline-flex p-4 bg-gradient-to-r ${gradient} rounded-2xl mb-6`}>
      <Icon className="h-8 w-8 text-white" />
    </div>
    <h3 className="text-2xl font-bold text-gray-800 mb-4">{title}</h3>
    <p className="text-gray-600 leading-relaxed">{description}</p>
  </div>
)

const StatCard = ({ number, label }) => (
  <div className="animate-slide-up">
    <div className="text-4xl md:text-5xl font-bold mb-2">{number}</div>
    <div className="text-lg opacity-90">{label}</div>
  </div>
)

const CategoryCard = ({ name, description, image, gradient }) => (
  <div className="glass rounded-2xl p-6 text-center card-hover animate-slide-up">
    <div className={`w-16 h-16 bg-gradient-to-r ${gradient} rounded-2xl flex items-center justify-center mx-auto mb-4 overflow-hidden`}>
      {image ? (
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover rounded-2xl"
        />
      ) : (
        <span className="text-2xl">🍭</span>
      )}
    </div>
    <h3 className="text-lg font-bold text-gray-800 mb-2">{name}</h3>
    <p className="text-sm text-gray-600">{description}</p>
  </div>
)

const FeaturedSweets = () => {
  const [featuredSweets, setFeaturedSweets] = useState([])
  const [loading, setLoading] = useState(true)
  const { addToCart } = useCart()
  const { isAuthenticated } = useAuth()

  useEffect(() => {
    fetchFeaturedSweets()
  }, [])

  const fetchFeaturedSweets = async () => {
    try {
      const response = await axios.get('/api/sweets')
      // Get 6 random featured sweets
      const shuffled = response.data.sort(() => 0.5 - Math.random())
      setFeaturedSweets(shuffled.slice(0, 6))
    } catch (error) {
      console.error('Failed to fetch featured sweets')
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = (sweet) => {
    if (!isAuthenticated) {
      toast.error('Please login to add items to cart')
      return
    }
    addToCart(sweet, 1)
  }

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, index) => (
          <div key={index} className="glass rounded-2xl p-6 animate-pulse">
            <div className="h-48 bg-gray-200 rounded-xl mb-4"></div>
            <div className="h-4 bg-gray-200 rounded mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3"></div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {featuredSweets.map((sweet, index) => (
        <div 
          key={sweet.id}
          className="glass rounded-2xl overflow-hidden card-hover animate-slide-up"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          {/* Image */}
          <div className="h-48 bg-gradient-to-br from-pink-200 via-purple-200 to-indigo-200 flex items-center justify-center relative overflow-hidden">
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
            <span className="text-4xl" style={{ display: sweet.image_url ? 'none' : 'flex' }}>🍭</span>
            
            {/* Category Badge */}
            <div className="absolute top-3 left-3 px-3 py-1 bg-white/90 rounded-full text-xs font-medium text-purple-600">
              {sweet.category}
            </div>
          </div>
          
          <div className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-bold text-gray-800">{sweet.name}</h3>
              <div className="flex items-center space-x-1">
                <Star className="h-4 w-4 text-yellow-400 fill-current" />
                <span className="text-sm text-gray-600">4.5</span>
              </div>
            </div>
            
            <p className="text-gray-600 text-sm mb-4 line-clamp-2">
              {sweet.description}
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
                {sweet.quantity > 0 ? 'In Stock' : 'Sold Out'}
              </span>
            </div>
            
            {isAuthenticated ? (
              <button
                onClick={() => handleAddToCart(sweet)}
                disabled={sweet.quantity === 0}
                className={`w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-xl font-medium transition-all ${
                  sweet.quantity > 0
                    ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white btn-hover'
                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}
              >
                <ShoppingBag className="h-4 w-4" />
                <span>{sweet.quantity > 0 ? 'Add to Cart' : 'Out of Stock'}</span>
              </button>
            ) : (
              <Link
                to="/login"
                className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-xl font-medium btn-hover"
              >
                <span>Login to Purchase</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export default HomePage