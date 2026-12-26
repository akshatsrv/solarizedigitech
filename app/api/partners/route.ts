import { NextResponse } from 'next/server'

interface PartnerPayload {
  companyName?: string
  establishedDate?: string
  workField?: string
  website?: string
  location?: string
  contactName?: string
  email?: string
  phone?: string
  howConnect?: string
  notes?: string
}

const DEFAULT_TO_EMAIL = 'info@solarizedigitech.com'
const DEFAULT_FROM_EMAIL = 'Solarize Digitech <onboarding@resend.dev>'

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as PartnerPayload
    const companyName = body.companyName?.trim() || ''
    const establishedDate = body.establishedDate?.trim() || ''
    const workField = body.workField?.trim() || ''
    const website = body.website?.trim() || 'Not provided'
    const location = body.location?.trim() || ''
    const contactName = body.contactName?.trim() || ''
    const email = body.email?.trim() || ''
    const phone = body.phone?.trim() || ''
    const howConnect = body.howConnect?.trim() || ''
    const notes = body.notes?.trim() || 'None'

    if (
      !companyName ||
      !establishedDate ||
      !workField ||
      !location ||
      !contactName ||
      !email ||
      !phone ||
      !howConnect
    ) {
      return NextResponse.json(
        { error: 'Please fill in all required partnership fields.' },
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
    const toEmail =
      process.env.PARTNERS_TO_EMAIL || process.env.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL
    const fromEmail = process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM_EMAIL

    if (!apiKey) {
      console.error('Partner form submission failed: RESEND_API_KEY is not configured.')
      return NextResponse.json(
        {
          error:
            'Email delivery is not configured yet. Please email us directly at info@solarizedigitech.com.',
        },
        { status: 503 }
      )
    }

    const textBody = [
      `New Partnership Request from solarizedigitech.com`,
      ``,
      `Company Name: ${companyName}`,
      `Establishment Date: ${establishedDate}`,
      `Work Field / Industry: ${workField}`,
      `Website: ${website}`,
      `Location (City, Country): ${location}`,
      `Contact Person: ${contactName}`,
      `Work Email: ${email}`,
      `Phone / WhatsApp: ${phone}`,
      ``,
      `How they connect / collaborate with Solarize Digitech:`,
      howConnect,
      ``,
      `Additional notes:`,
      notes,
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
        subject: `Partnership Inquiry: ${companyName} (${workField})`,
        text: textBody,
      }),
    })

    if (!resendResponse.ok) {
      const errorData = await resendResponse.text()
      console.error('Resend API error (partners):', resendResponse.status, errorData)
      return NextResponse.json(
        {
          error:
            'We could not send your partnership request right now. Please email info@solarizedigitech.com.',
        },
        { status: 502 }
      )
    }

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('Partners API error:', error)
    return NextResponse.json(
      { error: 'Invalid request. Please check your details and try again.' },
      { status: 400 }
    )
  }
}
