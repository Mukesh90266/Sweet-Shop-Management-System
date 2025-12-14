import React from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext.js'
import { useCart } from '../contexts/CartContext.js'
import { LogOut, User, ShoppingBag, Settings, Home, UserPlus, LogIn, DollarSign } from 'lucide-react'
import Cart from './Cart.js'

const Layout = ({ children }) => {
  const { user, logout, isAuthenticated, isAdmin } = useAuth()
  const { toggleCart, getCartItemsCount } = useCart()
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const isActive = (path) => location.pathname === path

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50">
      {/* Navigation */}
      <nav className="glass sticky top-0 z-50 border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="p-2 bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl group-hover:scale-110 transition-transform duration-300">
                <ShoppingBag className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                Sweet Shop
              </span>
            </Link>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center space-x-1">
              {isAuthenticated ? (
                <>
                  <NavLink to="/" icon={Home} label="Home" isActive={isActive('/')} />
                  <NavLink to="/dashboard" icon={ShoppingBag} label="Dashboard" isActive={isActive('/dashboard')} />
                  {isAdmin && (
                    <NavLink to="/admin" icon={Settings} label="Admin" isActive={isActive('/admin')} />
                  )}
                </>
              ) : (
                <>
                  <NavLink to="/" icon={Home} label="Home" isActive={isActive('/')} />
                  <NavLink to="/login" icon={LogIn} label="Login" isActive={isActive('/login')} />
                  <NavLink to="/register" icon={UserPlus} label="Register" isActive={isActive('/register')} />
                </>
              )}
            </div>

            {/* User Menu */}
            <div className="flex items-center space-x-4">
              {/* Currency Toggle */}
              <div className="hidden sm:flex items-center bg-white/50 rounded-full px-3 py-1">
                <DollarSign className="h-4 w-4 text-green-600 mr-1" />
                <span className="text-sm font-medium text-gray-700">USD</span>
                <span className="mx-1 text-gray-400">/</span>
                <span className="text-sm font-medium text-purple-600">₹ INR</span>
              </div>

              {isAuthenticated && (
                <button
                  onClick={toggleCart}
                  className="relative p-2 text-gray-600 hover:text-purple-600 rounded-full hover:bg-white/50 transition-all duration-200"
                  title="Shopping Cart"
                >
                  <ShoppingBag className="h-6 w-6" />
                  {getCartItemsCount() > 0 && (
                    <span className="absolute -top-1 -right-1 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                      {getCartItemsCount()}
                    </span>
                  )}
                </button>
              )}
              
              {isAuthenticated ? (
                <div className="flex items-center space-x-3">
                  <div className="hidden sm:flex items-center space-x-2 px-3 py-2 bg-white/50 rounded-full">
                    <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                      <User className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-sm font-medium text-gray-700">
                      {user?.name || user?.email?.split('@')[0]}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-full transition-all duration-200"
                    title="Logout"
                  >
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <Link
                    to="/login"
                    className="px-4 py-2 text-gray-700 hover:text-purple-600 font-medium transition-colors duration-200"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="px-6 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-medium btn-hover"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="animate-fade-in">
        {children}
      </main>

      {/* Cart */}
      <Cart />
    </div>
  )
}

const NavLink = ({ to, icon: Icon, label, isActive }) => (
  <Link
    to={to}
    className={`flex items-center space-x-2 px-4 py-2 rounded-full font-medium transition-all duration-200 ${
      isActive
        ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg'
        : 'text-gray-700 hover:bg-white/50 hover:text-purple-600'
    }`}
  >
    <Icon className="h-4 w-4" />
    <span className="text-sm">{label}</span>
  </Link>
)

export default Layout