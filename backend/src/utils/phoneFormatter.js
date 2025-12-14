// Phone number formatting utilities

/**
 * Format phone number for SMS sending
 * @param {string} phone - Raw phone number
 * @param {string} defaultCountryCode - Default country code (default: +91 for India)
 * @returns {string} - Formatted phone number with country code
 */
const formatPhoneForSMS = (phone, defaultCountryCode = '+91') => {
  // Remove all non-digit characters
  const cleanPhone = phone.replace(/\D/g, '');
  
  // If already has country code
  if (phone.startsWith('+')) {
    return phone;
  }
  
  // Indian numbers
  if (cleanPhone.startsWith('91') && cleanPhone.length === 12) {
    return '+' + cleanPhone;
  }
  
  // 10-digit Indian number
  if (cleanPhone.length === 10 && defaultCountryCode === '+91') {
    return '+91' + cleanPhone;
  }
  
  // US numbers
  if (cleanPhone.length === 10 && defaultCountryCode === '+1') {
    return '+1' + cleanPhone;
  }
  
  // 11-digit US number (with 1 prefix)
  if (cleanPhone.startsWith('1') && cleanPhone.length === 11) {
    return '+' + cleanPhone;
  }
  
  // Default: add the default country code
  return defaultCountryCode + cleanPhone;
};

/**
 * Validate phone number format
 * @param {string} phone - Phone number to validate
 * @returns {boolean} - True if valid format
 */
const isValidPhoneNumber = (phone) => {
  // Remove all non-digit characters for validation
  const cleanPhone = phone.replace(/\D/g, '');
  
  // Must be between 7 and 15 digits (international standard)
  if (cleanPhone.length < 7 || cleanPhone.length > 15) {
    return false;
  }
  
  // Common valid patterns
  const patterns = [
    /^\+\d{7,15}$/,           // International format: +1234567890
    /^\d{10}$/,               // 10-digit: 9876543210
    /^\d{11}$/,               // 11-digit: 19876543210
    /^\d{12}$/,               // 12-digit: 919876543210
    /^91\d{10}$/,             // Indian with 91: 919876543210
    /^1\d{10}$/,              // US with 1: 19876543210
  ];
  
  return patterns.some(pattern => pattern.test(phone.replace(/[\s\-\(\)]/g, '')));
};

/**
 * Format phone number for display
 * @param {string} phone - Phone number
 * @returns {string} - Formatted for display
 */
const formatPhoneForDisplay = (phone) => {
  const cleanPhone = phone.replace(/\D/g, '');
  
  // Indian format: +91 98765 43210
  if (cleanPhone.startsWith('91') && cleanPhone.length === 12) {
    return `+91 ${cleanPhone.slice(2, 7)} ${cleanPhone.slice(7)}`;
  }
  
  // US format: +1 (987) 654-3210
  if (cleanPhone.startsWith('1') && cleanPhone.length === 11) {
    return `+1 (${cleanPhone.slice(1, 4)}) ${cleanPhone.slice(4, 7)}-${cleanPhone.slice(7)}`;
  }
  
  // 10-digit format: (987) 654-3210
  if (cleanPhone.length === 10) {
    return `(${cleanPhone.slice(0, 3)}) ${cleanPhone.slice(3, 6)}-${cleanPhone.slice(6)}`;
  }
  
  return phone;
};

module.exports = {
  formatPhoneForSMS,
  isValidPhoneNumber,
  formatPhoneForDisplay
};