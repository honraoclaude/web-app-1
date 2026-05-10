import kb from '@/data/knowledge-base.json'

interface KBEntry {
  id: string
  category: string
  question: string
  answer: string
  keywords: string[]
}

export function searchKnowledgeBase(query: string, topK = 3): KBEntry[] {
  const tokens = query.toLowerCase().split(/\s+/).filter((t) => t.length > 2)

  const scored = (kb.entries as KBEntry[]).map((entry) => {
    let score = 0
    for (const token of tokens) {
      if (entry.keywords.some((k) => k.includes(token) || token.includes(k))) score += 3
      if (entry.question.toLowerCase().includes(token)) score += 2
      if (entry.answer.toLowerCase().includes(token)) score += 1
    }
    return { entry, score }
  })

  return scored
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
    .map((r) => r.entry)
}
