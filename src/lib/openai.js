import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export async function parseInvoice(text) {
  try {
    if (!import.meta.env.VITE_OPENAI_API_KEY) {
      // Demo mode - return mock parsed data
      return {
        payee: 'Demo Electric Company',
        amount: 125.50,
        due_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        category: 'Utilities'
      }
    }

    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are an invoice parser. Extract payment details from text and return ONLY a JSON object with: payee, amount (number), due_date (YYYY-MM-DD format), and category. No other text.'
        },
        {
          role: 'user',
          content: `Parse this invoice text and extract payment details: ${text}`
        }
      ],
      temperature: 0,
    })

    const response = completion.choices[0].message.content
    return JSON.parse(response)
  } catch (error) {
    console.error('Error parsing invoice:', error)
    throw new Error('Failed to parse invoice')
  }
}