import React, { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext.js'
import toast from 'react-hot-toast'
import { Mail, Phone, RefreshCw, CheckCircle, Clock, ArrowLeft, Check } from 'lucide-react'
import axios from 'axios'

const OTPVerificationPage = () => {
  const [otpData, setOtpData] = useState({
    emailOTP: '',
    phoneOTP: ''
  })
  const [verificationStatus, setVerificationStatus] = useState({
    emailVerified: false,
    phoneVerified: false
  })
  const [loading, setLoading] = useState(false)
  const [resendLoading, setResendLoading] = useState({ email: false, phone: false })
  const [timeLeft, setTimeLeft] = useState(600) 
  
  const navigate = useNavigate()
  const location = useLocation()
  
  const { userId, email, phone } = location.state || {}

  useEffect(() => {
    if (!userId) {
      navigate('/register')
      return
    }

    // Countdown timer
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [userId, navigate])

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleOTPChange = (type, value) => {
    // Only allow numbers and limit to 6 digits
    const numericValue = value.replace(/\D/g, '').slice(0, 6)
    setOtpData(prev => ({
      ...prev,
      [type]: numericValue
    }))
  }

  const handleVerifyOTP = async (e) => {
    e.preventDefault()
    
    // Check if at least one OTP is provided
    if (otpData.emailOTP.length === 0 && otpData.phoneOTP.length === 0) {
      toast.error('Please enter at least one OTP')
      return
    }

    // Validate OTP lengths if provided
    if (otpData.emailOTP.length > 0 && otpData.emailOTP.length !== 6) {
      toast.error('Email OTP must be 6 digits')
      return
    }

    if (otpData.phoneOTP.length > 0 && otpData.phoneOTP.length !== 6) {
      toast.error('Phone OTP must be 6 digits')
      return
    }

    setLoading(true)

    try {
      const response = await axios.post('/api/auth/verify-otp', {
        userId,
        emailOTP: otpData.emailOTP || undefined,
        phoneOTP: otpData.phoneOTP || undefined
      })

      if (response.data.success) {
        // Store token and user data
        localStorage.setItem('token', response.data.token)
        axios.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`
        
        toast.success('🎉 Account fully verified! Welcome to Sweet Shop!')
        navigate('/dashboard')
      } else if (response.data.partialSuccess) {
        // Partial verification success
        toast.success(response.data.message)
        
        // Update verification status
        setVerificationStatus({
          emailVerified: response.data.emailVerified,
          phoneVerified: response.data.phoneVerified
        })
        
        // Clear verified OTP fields
        if (response.data.emailVerified && otpData.emailOTP) {
          setOtpData(prev => ({ ...prev, emailOTP: '' }))
        }
        if (response.data.phoneVerified && otpData.phoneOTP) {
          setOtpData(prev => ({ ...prev, phoneOTP: '' }))
        }
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.response?.data?.error || 'Verification failed'
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const handleResendOTP = async (type) => {
    setResendLoading(prev => ({ ...prev, [type]: true }))

    try {
      const response = await axios.post('/api/auth/resend-otp', {
        userId,
        type
      })

      if (response.data.success) {
        toast.success(`${type === 'email' ? 'Email' : 'SMS'} OTP sent successfully!`)
        setTimeLeft(600) // Reset timer
      } else {
        toast.error(response.data.message || 'Failed to resend OTP')
      }
    } catch (error) {
      toast.error('Failed to resend OTP')
    } finally {
      setResendLoading(prev => ({ ...prev, [type]: false }))
    }
  }

  if (!userId) {
    return null
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">
        {/* Back Button */}
        <button
          onClick={() => navigate('/register')}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Registration</span>
        </button>

        {/* Verification Card */}
        <div className="glass rounded-3xl p-8 shadow-2xl animate-slide-up">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex p-3 bg-gradient-to-r from-green-500 to-blue-600 rounded-2xl mb-4">
              <CheckCircle className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Verify Your Account</h2>
            <p className="text-gray-600 mb-4">
              We've sent verification codes to your email and phone number
            </p>
            
            {/* Timer */}
            <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
              <Clock className="h-4 w-4" />
              <span>Codes expire in: {formatTime(timeLeft)}</span>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-3 mb-6">
            <div className={`flex items-center space-x-3 p-3 rounded-xl ${verificationStatus.emailVerified ? 'bg-green-50 border-2 border-green-200' : 'bg-blue-50'}`}>
              <Mail className={`h-5 w-5 ${verificationStatus.emailVerified ? 'text-green-600' : 'text-blue-600'}`} />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-700">Email</p>
                <p className="text-sm text-gray-600">{email}</p>
              </div>
              {verificationStatus.emailVerified && (
                <div className="flex items-center space-x-1 text-green-600">
                  <Check className="h-4 w-4" />
                  <span className="text-xs font-medium">Verified</span>
                </div>
              )}
            </div>
            <div className={`flex items-center space-x-3 p-3 rounded-xl ${verificationStatus.phoneVerified ? 'bg-green-50 border-2 border-green-200' : 'bg-green-50'}`}>
              <Phone className={`h-5 w-5 ${verificationStatus.phoneVerified ? 'text-green-600' : 'text-green-600'}`} />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-700">Phone</p>
                <p className="text-sm text-gray-600">{phone}</p>
              </div>
              {verificationStatus.phoneVerified && (
                <div className="flex items-center space-x-1 text-green-600">
                  <Check className="h-4 w-4" />
                  <span className="text-xs font-medium">Verified</span>
                </div>
              )}
            </div>
          </div>

          {/* OTP Form */}
          <form onSubmit={handleVerifyOTP} className="space-y-6">
            {/* Email OTP */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="block text-sm font-semibold text-gray-700">
                  Email Verification Code
                </label>
                <button
                  type="button"
                  onClick={() => handleResendOTP('email')}
                  disabled={resendLoading.email || timeLeft === 0 || verificationStatus.emailVerified}
                  className="text-sm text-blue-600 hover:text-blue-700 disabled:opacity-50 flex items-center space-x-1"
                >
                  {resendLoading.email ? (
                    <RefreshCw className="h-3 w-3 animate-spin" />
                  ) : (
                    <RefreshCw className="h-3 w-3" />
                  )}
                  <span>Resend</span>
                </button>
              </div>
              <input
                type="text"
                value={verificationStatus.emailVerified ? '✓ Verified' : otpData.emailOTP}
                onChange={(e) => !verificationStatus.emailVerified && handleOTPChange('emailOTP', e.target.value)}
                disabled={verificationStatus.emailVerified}
                className={`w-full px-4 py-3 border rounded-xl focus:outline-none transition-all duration-200 text-center text-2xl font-mono tracking-widest ${
                  verificationStatus.emailVerified 
                    ? 'bg-green-50 border-green-200 text-green-600 cursor-not-allowed' 
                    : 'bg-white/50 border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                }`}
                placeholder={verificationStatus.emailVerified ? '✓ Verified' : '000000'}
                maxLength="6"
              />
            </div>

            {/* Phone OTP */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="block text-sm font-semibold text-gray-700">
                  Phone Verification Code
                </label>
                <button
                  type="button"
                  onClick={() => handleResendOTP('phone')}
                  disabled={resendLoading.phone || timeLeft === 0 || verificationStatus.phoneVerified}
                  className="text-sm text-green-600 hover:text-green-700 disabled:opacity-50 flex items-center space-x-1"
                >
                  {resendLoading.phone ? (
                    <RefreshCw className="h-3 w-3 animate-spin" />
                  ) : (
                    <RefreshCw className="h-3 w-3" />
                  )}
                  <span>Resend</span>
                </button>
              </div>
              <input
                type="text"
                value={verificationStatus.phoneVerified ? '✓ Verified' : otpData.phoneOTP}
                onChange={(e) => !verificationStatus.phoneVerified && handleOTPChange('phoneOTP', e.target.value)}
                disabled={verificationStatus.phoneVerified}
                className={`w-full px-4 py-3 border rounded-xl focus:outline-none transition-all duration-200 text-center text-2xl font-mono tracking-widest ${
                  verificationStatus.phoneVerified 
                    ? 'bg-green-50 border-green-200 text-green-600 cursor-not-allowed' 
                    : 'bg-white/50 border-gray-200 focus:ring-2 focus:ring-green-500 focus:border-transparent'
                }`}
                placeholder={verificationStatus.phoneVerified ? '✓ Verified' : '000000'}
                maxLength="6"
              />
            </div>

            {/* Verify Button */}
            <button
              type="submit"
              disabled={loading || (otpData.emailOTP.length === 0 && otpData.phoneOTP.length === 0)}
              className="w-full flex items-center justify-center space-x-2 py-3 px-4 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-xl font-semibold btn-hover disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                <>
                  <CheckCircle className="h-5 w-5" />
                  <span>
                    {otpData.emailOTP.length === 6 && otpData.phoneOTP.length === 6 
                      ? 'Verify Both' 
                      : otpData.emailOTP.length === 6 
                        ? 'Verify Email' 
                        : otpData.phoneOTP.length === 6 
                          ? 'Verify Phone' 
                          : 'Verify OTP'}
                  </span>
                </>
              )}
            </button>
          </form>

          {/* Help Text */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500">
              Didn't receive the codes? Check your spam folder or try resending.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OTPVerificationPage