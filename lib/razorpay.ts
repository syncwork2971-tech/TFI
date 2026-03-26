// SERVER ONLY
import Razorpay from 'razorpay'

export const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || '', // Fallbacks prevent crash if env is missing during build
  key_secret: process.env.RAZORPAY_KEY_SECRET || '',
})
