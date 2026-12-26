import { NextResponse } from 'next/server'

const DEFAULT_TO_EMAIL = 'info@solarizedigitech.com'
const DEFAULT_FROM_EMAIL = 'Solarize Digitech <onboarding@resend.dev>'
const MAX_CV_BYTES = 5 * 1024 * 1024

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const fullName = String(formData.get('fullName') || '').trim()
    const email = String(formData.get('email') || '').trim()
    const phone = String(formData.get('phone') || '').trim()
    const location = String(formData.get('location') || '').trim()
    const linkedin = String(formData.get('linkedin') || '').trim()
    const portfolio = String(formData.get('portfolio') || '').trim()
    const experience = String(formData.get('experience') || '').trim()
    const currentRole = String(formData.get('currentRole') || '').trim()
    const availability = String(formData.get('availability') || '').trim()
    const coverNote = String(formData.get('coverNote') || '').trim()
    const cv = formData.get('cv') as File | null

    if (!fullName || !email || !phone || !location || !linkedin || !experience || !availability || !coverNote) {
      return NextResponse.json(
        { error: 'Please fill in all required application fields.' },
        { status: 400 }
      )
    }

    if (!cv || typeof cv === 'string' || cv.size === 0) {
      return NextResponse.json(
        { error: 'Please attach your CV / Resume.' },
        { status: 400 }
      )
    }

    if (cv.size > MAX_CV_BYTES) {
      return NextResponse.json(
        { error: 'CV file must be 5MB or smaller.' },
        { status: 400 }
      )
    }

    const apiKey = process.env.RESEND_API_KEY
    const toEmail = process.env.CAREERS_TO_EMAIL || process.env.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL
    const fromEmail = process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM_EMAIL

    if (!apiKey) {
      console.error('Careers form submission failed: RESEND_API_KEY is not configured.')
      return NextResponse.json(
        {
          error:
            'Application email delivery is not configured yet. Please email your CV directly to info@solarizedigitech.com.',
        },
        { status: 503 }
      )
    }

    const buffer = Buffer.from(await cv.arrayBuffer())
    const textBody = [
      `New Job Application — Sales Representative (Full Commission)`,
      ``,
      `Full Name: ${fullName}`,
      `Email: ${email}`,
      `Phone / WhatsApp: ${phone}`,
      `Location: ${location}`,
      `LinkedIn: ${linkedin}`,
      `Portfolio / Website: ${portfolio || 'Not provided'}`,
      `Years of Experience: ${experience}`,
      `Current / Last Role: ${currentRole || 'Not provided'}`,
      `Availability: ${availability}`,
      ``,
      `Why they are a great fit:`,
      coverNote,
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
        subject: `Job Application: Sales Representative — ${fullName}`,
        text: textBody,
        attachments: [
          {
            filename: cv.name,
            content: buffer.toString('base64'),
          },
        ],
      }),
    })

    if (!resendResponse.ok) {
      const errorData = await resendResponse.text()
      console.error('Resend API error (careers):', resendResponse.status, errorData)
      return NextResponse.json(
        {
          error:
            'Could not submit your application right now. Please email your CV to info@solarizedigitech.com.',
        },
        { status: 502 }
      )
    }

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('Careers API error:', error)
    return NextResponse.json(
      { error: 'Invalid request. Please check your details and try again.' },
      { status: 400 }
    )
  }
}
