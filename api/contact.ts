import type { VercelRequest, VercelResponse } from '@vercel/node'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

const REASONS = ['Partner', 'Research', 'Investor', 'Other']

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { name, email, message, reason } = req.body || {}

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required' })
  }

  // Older clients send no reason; anything outside the list is rejected.
  const topic = reason ?? 'Other'
  if (!REASONS.includes(topic)) {
    return res.status(400).json({ error: 'Unknown reason' })
  }

  try {
    // The Resend SDK reports failures in the result rather than throwing.
    const { error } = await resend.emails.send({
      from: 'Sutera Hijau Website <noreply@suterahijau.com>',
      to: 'admin@suterahijau.com',
      replyTo: email,
      subject: `[Website] ${topic}: enquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nReason: ${topic}\n\nMessage:\n${message}`,
    })
    if (error) {
      return res.status(502).json({ error: 'Failed to send message' })
    }

    return res.status(200).json({ ok: true })
  } catch (err) {
    return res.status(500).json({ error: 'Failed to send message' })
  }
}
