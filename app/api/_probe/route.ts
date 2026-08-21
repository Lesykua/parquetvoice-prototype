// TEMPORARY diagnostic — throwaway branch only, never merge to main.
// Reports which HF providers this token is actually permitted to call.
import { NextResponse } from 'next/server'
import { hfChat, HF_TEXT_CANDIDATES, HF_SUMMARY_CANDIDATES } from '@/lib/hf-client'

export async function GET() {
  const seen = new Set<string>()
  const all = [...HF_TEXT_CANDIDATES, ...HF_SUMMARY_CANDIDATES].filter(c => {
    const k = `${c.provider}|${c.model}`
    if (seen.has(k)) return false
    seen.add(k)
    return true
  })

  const results = await Promise.all(all.map(async ({ provider, model }) => {
    const t0 = Date.now()
    try {
      const content = await hfChat({
        provider, model,
        messages: [{ role: 'user', content: 'Reply with the single word: ok' }],
        maxTokens: 5, temperature: 0,
      })
      return { provider, model, ok: true, ms: Date.now() - t0, sample: content.slice(0, 20) }
    } catch (err) {
      return { provider, model, ok: false, ms: Date.now() - t0, error: String(err).slice(0, 180) }
    }
  }))

  return NextResponse.json({ tokenPresent: Boolean(process.env.HF_API_TOKEN), results })
}
