import { NextResponse } from 'next/server'
import { razorpay } from '@/lib/razorpay'
import { registrationSchema } from '@/lib/validations'
import { siteConfig } from '@/lib/site.config'
import { ratelimit } from '@/lib/upstash'

export async function POST(req: Request) {
  try {
    // Rate limit
    const ip = req.headers.get('x-forwarded-for') ?? '127.0.0.1'
    const { success } = await ratelimit.limit(ip)
    if (!success) {
      return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
    }

    const body = await req.json()

    // Honeypot check
    if (body.website) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
    }

    // Validate
    const parsed = registrationSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid data', details: parsed.error.flatten() }, { status: 400 })
    }

    const { category, city } = parsed.data

    // Get price from SERVER config — never from request body
    const categoryConfig = siteConfig.categories.find(c => c.slug === category && c.active)
    if (!categoryConfig) {
      return NextResponse.json({ error: 'Invalid category' }, { status: 400 })
    }

    const cityConfig = siteConfig.cities.find(c => c.slug === city && c.active)
    if (!cityConfig) {
      return NextResponse.json({ error: 'Invalid city' }, { status: 400 })
    }

    // Validate conditional fields
    if (category === 'tfi-junior') {
      if (!parsed.data.kidName || !parsed.data.kidAge || !parsed.data.kidGender) {
        return NextResponse.json({ error: "Kid's name, age, and gender are required for TFI Junior" }, { status: 400 })
      }
    }

    if (category === 'business-excellence') {
      if (!parsed.data.companyName) {
        return NextResponse.json({ error: 'Company name required for Business Excellence' }, { status: 400 })
      }
    }

    if (category === 'best-physique') {
      if (!parsed.data.weight) {
        return NextResponse.json({ error: 'Weight is required for Best Physique' }, { status: 400 })
      }
    }

    // Create Razorpay order with PRICE FROM SERVER
    const order = await razorpay.orders.create({
      amount: categoryConfig.price, // paise — from siteConfig
      currency: 'INR',
      notes: {
        firstName: parsed.data.firstName,
        lastName: parsed.data.lastName,
        email: parsed.data.email,
        phone: parsed.data.phone,
        // For TFI Junior: gender/age are kid's. For others: participant's own
        gender: parsed.data.kidGender ?? parsed.data.gender ?? '',
        age: parsed.data.kidAge ?? parsed.data.age ?? '',
        city: cityConfig.name,
        citySlug: cityConfig.slug,
        category: categoryConfig.title,
        categorySlug: categoryConfig.slug,
        // TFI Junior
        kidName: parsed.data.kidName ?? '',
        kidAge: parsed.data.kidAge ?? '',
        kidGender: parsed.data.kidGender ?? '',
        // Business Excellence
        companyName: parsed.data.companyName ?? '',
        // Best Physique
        weight: parsed.data.weight ?? '',
      },
    })

    return NextResponse.json({ orderId: order.id })
  } catch (error) {
    console.error('Create order error:', error)
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 })
  }
}

export async function GET(req: Request) {
  try {
    const ip = req.headers.get('x-forwarded-for') ?? '127.0.0.1'
    // Hit Redis with a dummy ping key to keep it active
    const { success } = await ratelimit.limit(`${ip}_ping`)
    return NextResponse.json({ status: 'ok', redis: 'active', limitPassed: success })
  } catch (error) {
    console.error('Ping Redis error:', error)
    return NextResponse.json({ status: 'error', error: String(error) }, { status: 500 })
  }
}

