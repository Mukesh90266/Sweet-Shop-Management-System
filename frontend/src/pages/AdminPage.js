import React, { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext.js'
import { Navigate } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'
import { 
  Plus, Edit, Trash2, Package, Search, Filter, 
  Settings, BarChart3, Users, ShoppingBag, 
  TrendingUp, DollarSign, Star, Eye, X 
} from 'lucide-react'

const AdminPage = () => {
  const { isAuthenticated, isAdmin } = useAuth()
  const [sweets, setSweets] = useState([])
  const [loading, setLoading] = useState(true)
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingSweet, setEditingSweet] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    quantity: '',
    description: ''
  })

  useEffect(() => {
    if (isAdmin) {
      fetchSweets()
    }
  }, [isAdmin])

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

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    try {
      if (editingSweet) {
        await axios.put(`/api/sweets/${editingSweet.id}`, formData)
        toast.success('Sweet updated successfully! ✨')
      } else {
        await axios.post('/api/sweets', formData)
        toast.success('Sweet added successfully! 🎉')
      }
      
      resetForm()
      fetchSweets()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed')
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this sweet?')) {
      try {
        await axios.delete(`/api/sweets/${id}`)
        toast.success('Sweet deleted successfully!')
        fetchSweets()
      } catch (error) {
        toast.error('Failed to delete sweet')
      }
    }
  }

  const handleRestock = async (id) => {
    const quantity = prompt('Enter quantity to add:')
    if (quantity && !isNaN(quantity)) {
      try {
        await axios.post(`/api/sweets/${id}/restock`, { quantity: parseInt(quantity) })
        toast.success('Sweet restocked successfully! 📦')
        fetchSweets()
      } catch (error) {
        toast.error('Failed to restock sweet')
      }
    }
  }

  const resetForm = () => {
    setFormData({
      name: '',
      category: '',
      price: '',
      quantity: '',
      description: ''
    })
    setShowAddForm(false)
    setEditingSweet(null)
  }

  const startEdit = (sweet) => {
    setFormData({
      name: sweet.name,
      category: sweet.category,
      price: sweet.price.toString(),
      quantity: sweet.quantity.toString(),
      description: sweet.description || ''
    })
    setEditingSweet(sweet)
    setShowAddForm(true)
  }

  const filteredSweets = sweets.filter(sweet => {
    const matchesSearch = sweet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         sweet.category.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = !categoryFilter || sweet.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  const categories = [...new Set(sweets.map(sweet => sweet.category))]
  const totalSweets = sweets.length
  const totalValue = sweets.reduce((sum, sweet) => sum + (sweet.price * sweet.quantity), 0)
  const lowStockItems = sweets.filter(sweet => sweet.quantity < 20).length

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center animate-slide-up">
          <div className="w-24 h-24 bg-gradient-to-r from-red-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Settings className="h-12 w-12 text-red-500" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Access Denied</h2>
          <p className="text-gray-600 text-lg">You don't have permission to access the admin panel.</p>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading admin dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-slide-up">
          <div className="inline-flex p-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl mb-4">
            <Settings className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Admin <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Dashboard</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Manage your sweet inventory and monitor business performance
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8 animate-slide-up">
          <StatCard
            icon={ShoppingBag}
            title="Total Products"
            value={totalSweets}
            gradient="from-blue-500 to-purple-600"
          />
          <StatCard
            icon={DollarSign}
            title="Inventory Value"
            value={`$${totalValue.toFixed(2)}`}
            gradient="from-green-500 to-blue-600"
          />
          <StatCard
            icon={TrendingUp}
            title="Categories"
            value={categories.length}
            gradient="from-purple-500 to-pink-600"
          />
          <StatCard
            icon={Package}
            title="Low Stock"
            value={lowStockItems}
            gradient="from-orange-500 to-red-600"
            alert={lowStockItems > 0}
          />
        </div>

        {/* Controls */}
        <div className="glass rounded-2xl p-6 mb-8 animate-slide-up">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-500" />
              <span className="font-semibold text-gray-700">Manage Inventory</span>
            </div>
            <button
              onClick={() => setShowAddForm(true)}
              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-xl font-semibold btn-hover shadow-lg"
            >
              <Plus className="h-5 w-5" />
              <span>Add New Sweet</span>
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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

            <div className="text-sm text-gray-600 flex items-center">
              Showing {filteredSweets.length} of {totalSweets} products
            </div>
          </div>
        </div>

        {/* Add/Edit Form Modal */}
        {showAddForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="glass rounded-3xl p-8 max-w-md w-full animate-slide-up">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">
                  {editingSweet ? 'Edit Sweet' : 'Add New Sweet'}
                </h2>
                <button
                  onClick={resetForm}
                  className="p-2 text-gray-500 hover:text-gray-700 rounded-full hover:bg-gray-100"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="Sweet Name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                  className="w-full px-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <input
                  type="text"
                  placeholder="Category"
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  required
                  className="w-full px-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <input
                  type="number"
                  step="0.01"
                  placeholder="Price ($)"
                  value={formData.price}
                  onChange={(e) => setFormData({...formData, price: e.target.value})}
                  required
                  className="w-full px-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <input
                  type="number"
                  placeholder="Quantity"
                  value={formData.quantity}
                  onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                  required
                  className="w-full px-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <textarea
                  placeholder="Description (optional)"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full px-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  rows="3"
                />
                <div className="flex space-x-4 pt-4">
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-xl font-semibold btn-hover"
                  >
                    {editingSweet ? 'Update Sweet' : 'Add Sweet'}
                  </button>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="flex-1 py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Sweets Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-slide-up">
          {filteredSweets.map((sweet, index) => (
            <SweetManagementCard
              key={sweet.id}
              sweet={sweet}
              onEdit={startEdit}
              onDelete={handleDelete}
              onRestock={handleRestock}
              delay={index * 50}
            />
          ))}
        </div>

        {filteredSweets.length === 0 && (
          <div className="text-center py-16 animate-slide-up">
            <div className="w-24 h-24 bg-gradient-to-r from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-12 w-12 text-gray-400" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-2">No sweets found</h3>
            <p className="text-gray-600">Try adjusting your search criteria or add new products</p>
          </div>
        )}
      </div>
    </div>
  )
}

const StatCard = ({ icon: Icon, title, value, gradient, alert }) => (
  <div className={`glass rounded-2xl p-6 card-hover animate-slide-up ${alert ? 'ring-2 ring-orange-200' : ''}`}>
    <div className="flex items-center justify-between mb-4">
      <div className={`p-3 bg-gradient-to-r ${gradient} rounded-xl`}>
        <Icon className="h-6 w-6 text-white" />
      </div>
      {alert && <div className="w-3 h-3 bg-orange-500 rounded-full animate-pulse"></div>}
    </div>
    <div className="text-2xl font-bold text-gray-800 mb-1">{value}</div>
    <div className="text-sm text-gray-600">{title}</div>
  </div>
)

const SweetManagementCard = ({ sweet, onEdit, onDelete, onRestock, delay }) => (
  <div 
    className="glass rounded-2xl overflow-hidden card-hover animate-slide-up"
    style={{ animationDelay: `${delay}ms` }}
  >
    {/* Image */}
    <div className="h-40 bg-gradient-to-br from-pink-200 via-purple-200 to-indigo-200 flex items-center justify-center relative overflow-hidden">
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
      <div className={`absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-medium ${
        sweet.quantity > 20 
          ? 'bg-green-100 text-green-800' 
          : sweet.quantity > 0
          ? 'bg-yellow-100 text-yellow-800'
          : 'bg-red-100 text-red-800'
      }`}>
        {sweet.quantity} left
      </div>
    </div>
    
    <div className="p-6">
      <div className="flex items-start justify-between mb-2">
        <h3 className="text-lg font-bold text-gray-800 line-clamp-1">{sweet.name}</h3>
        <div className="flex items-center space-x-1">
          <Star className="h-4 w-4 text-yellow-400 fill-current" />
          <span className="text-sm text-gray-600">4.5</span>
        </div>
      </div>
      
      <p className="text-purple-600 font-medium text-sm mb-2">{sweet.category}</p>
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
        {sweet.description || 'No description available'}
      </p>
      
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            ${sweet.price}
          </div>
          <div className="text-sm text-purple-600">₹{(sweet.price * 83.12).toFixed(0)}</div>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-600">
            Value: ${(sweet.price * sweet.quantity).toFixed(2)}
          </div>
          <div className="text-xs text-gray-500">
            ₹{((sweet.price * sweet.quantity) * 83.12).toFixed(0)}
          </div>
        </div>
      </div>
      
      {/* Action Buttons */}
      <div className="grid grid-cols-3 gap-2">
        <button
          onClick={() => onEdit(sweet)}
          className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
          title="Edit"
        >
          <Edit className="h-4 w-4 mx-auto" />
        </button>
        <button
          onClick={() => onRestock(sweet.id)}
          className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-colors"
          title="Restock"
        >
          <Package className="h-4 w-4 mx-auto" />
        </button>
        <button
          onClick={() => onDelete(sweet.id)}
          className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
          title="Delete"
        >
          <Trash2 className="h-4 w-4 mx-auto" />
        </button>
      </div>
    </div>
  </div>
)

export default AdminPage