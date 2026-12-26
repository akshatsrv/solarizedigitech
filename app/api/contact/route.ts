import { NextResponse } from 'next/server'

interface ContactPayload {
  name?: string
  email?: string
  company?: string
  capability?: string
  services?: string[]
  message?: string
}

const DEFAULT_TO_EMAIL = 'sales@solarizedigitech.com'
const DEFAULT_FROM_EMAIL = 'Solarize Digitech <onboarding@resend.dev>'

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload
    const name = body.name?.trim() || ''
    const email = body.email?.trim() || ''
    const company = body.company?.trim() || 'Not provided'
    const capability = body.capability?.trim() || 'General inquiry'
    const services = Array.isArray(body.services)
      ? body.services.map((s) => String(s).trim()).filter(Boolean)
      : []
    const message = body.message?.trim() || ''

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Please fill in your name, email, and project details.' },
        { status: 400 }
      )
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid work email address.' },
        { status: 400 }
      )
    }

    const apiKey = process.env.RESEND_API_KEY
    const toEmail = process.env.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL
    const fromEmail = process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM_EMAIL

    if (!apiKey) {
      console.error('Contact form submission failed: RESEND_API_KEY is not configured.')
      return NextResponse.json(
        {
          error:
            'Email delivery is not configured yet. Please email us directly at sales@solarizedigitech.com.',
        },
        { status: 503 }
      )
    }

    const textBody = [
      `New inquiry from solarizedigitech.com`,
      ``,
      `Name: ${name}`,
      `Email: ${email}`,
      `Company: ${company}`,
      `Area of interest: ${capability}`,
      ...(services.length > 0 ? [`Selected services: ${services.join(', ')}`] : []),
      ``,
      `Project details:`,
      message,
    ].join('\n')

    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `New Inquiry: ${capability} — ${name}`,
        text: textBody,
      }),
    })

    if (!resendResponse.ok) {
      const errorData = await resendResponse.text()
      console.error('Resend API error:', resendResponse.status, errorData)
      return NextResponse.json(
        {
          error:
            'We could not send your inquiry right now. Please try again or email sales@solarizedigitech.com.',
        },
        { status: 502 }
      )
    }

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('Contact API error:', error)
    return NextResponse.json(
      { error: 'Invalid request. Please check your details and try again.' },
      { status: 400 }
    )
  }
}
