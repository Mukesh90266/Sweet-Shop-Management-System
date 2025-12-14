# 📱 Twilio SMS Setup Guide

To enable real SMS OTP delivery, you need to set up a Twilio account and configure the credentials.

## 🚀 Quick Setup Steps

### 1. Create Twilio Account
1. Go to [https://www.twilio.com/](https://www.twilio.com/)
2. Sign up for a free account
3. Verify your email and phone number

### 2. Get Your Credentials
1. Go to your [Twilio Console](https://console.twilio.com/)
2. Find your **Account SID** and **Auth Token** on the dashboard
3. Go to **Phone Numbers** → **Manage** → **Active numbers**
4. Get your Twilio phone number (or buy one if needed)

### 3. Configure Environment Variables
Update your `.env` file in the `backend` folder:

```env
# Twilio Configuration (for SMS OTP)
TWILIO_ACCOUNT_SID=your_actual_account_sid_here
TWILIO_AUTH_TOKEN=your_actual_auth_token_here
TWILIO_PHONE_NUMBER=+1234567890
```

### 4. Phone Number Format
The system automatically formats phone numbers:
- **Indian numbers**: `9876543210` → `+919876543210`
- **US numbers**: `1234567890` → `+11234567890`
- **International**: Use full format like `+919876543210`

## 🆓 Free Tier Limitations
- Twilio free accounts can only send SMS to verified phone numbers
- You get $15.50 in free credits
- SMS costs ~$0.0075 per message

## 🧪 Testing Without Twilio
If you don't set up Twilio, the system will:
1. Log OTPs to the backend console (for development)
2. Still work perfectly for testing
3. Show "SMS service unavailable" message

## 🔧 Verification
After setup, restart your backend server:
```bash
cd "Sweet Shop Management System/backend"
npm start
```

The console will show:
- `✅ SMS sent successfully to +919876543210, SID: SM...` (if Twilio works)
- `📱 SMS OTP for +919876543210: 123456` (if using console fallback)

## 📞 Supported Countries
Twilio supports SMS in 180+ countries. Popular formats:
- **India**: `+91` prefix
- **USA**: `+1` prefix  
- **UK**: `+44` prefix
- **Canada**: `+1` prefix

## 🛡️ Security Notes
- Never commit your Twilio credentials to version control
- Use environment variables only
- Rotate your Auth Token periodically
- Monitor usage in Twilio Console

---

**Need Help?** Check the [Twilio SMS Quickstart Guide](https://www.twilio.com/docs/sms/quickstart)