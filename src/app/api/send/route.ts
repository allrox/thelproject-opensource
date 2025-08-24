import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const { name, email, phone } = await req.json()

  console.log('📨 Dados recebidos:', { name, email, phone })
  console.log('🔑 SERVICE_ID:', process.env.EMAILJS_SERVICE_ID)
  console.log('🔑 TEMPLATE_ID:', process.env.EMAILJS_TEMPLATE_ID)
  console.log('🔑 API_KEY:', process.env.EMAILJS_API_KEY)

  const data = {
    service_id: process.env.EMAILJS_SERVICE_ID,
    template_id: process.env.EMAILJS_TEMPLATE_ID,
    user_id: process.env.EMAILJS_API_KEY,
    template_params: {
      name,
      email,
      phone,
    },
  }

  try {
    const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error('❌ EmailJS Response Error:', errorText)
      throw new Error('Falha ao enviar e-mail')
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('❌ Erro no envio:', error)
    return NextResponse.json({ success: false }, { status: 500 })
  }
}
