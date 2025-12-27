import { NextResponse } from 'next/server'

const categories = ['tech', 'entertainment', 'lifestyle', 'gaming', 'science', 'education']

const trendingTopicsPool = [
  { topic: 'AI-powered productivity tools revolutionizing work', category: 'tech', baseScore: 85 },
  { topic: 'Behind the scenes of blockbuster movie production', category: 'entertainment', baseScore: 92 },
  { topic: 'Minimalist lifestyle transformations', category: 'lifestyle', baseScore: 78 },
  { topic: 'Latest gaming console features and reviews', category: 'gaming', baseScore: 88 },
  { topic: 'Space exploration discoveries and missions', category: 'science', baseScore: 90 },
  { topic: 'Quick learning techniques for any skill', category: 'education', baseScore: 82 },
  { topic: 'Virtual reality experiences and applications', category: 'tech', baseScore: 86 },
  { topic: 'Celebrity interviews and exclusive content', category: 'entertainment', baseScore: 79 },
  { topic: 'Sustainable living tips and eco-friendly products', category: 'lifestyle', baseScore: 84 },
  { topic: 'Esports tournaments and competitive gaming', category: 'gaming', baseScore: 87 },
  { topic: 'Breakthrough medical research and treatments', category: 'science', baseScore: 91 },
  { topic: 'Online learning platforms comparison', category: 'education', baseScore: 76 },
  { topic: 'Cryptocurrency and blockchain innovations', category: 'tech', baseScore: 83 },
  { topic: 'Music festivals and concert experiences', category: 'entertainment', baseScore: 80 },
  { topic: 'Travel destinations and adventure guides', category: 'lifestyle', baseScore: 89 },
  { topic: 'Indie game development success stories', category: 'gaming', baseScore: 81 },
  { topic: 'Climate change solutions and technologies', category: 'science', baseScore: 93 },
  { topic: 'Language learning methods and apps', category: 'education', baseScore: 77 },
  { topic: 'Smart home automation setups', category: 'tech', baseScore: 85 },
  { topic: 'Streaming platform original content', category: 'entertainment', baseScore: 88 },
  { topic: 'Fitness challenges and workout routines', category: 'lifestyle', baseScore: 86 },
  { topic: 'Retro gaming nostalgia and remasters', category: 'gaming', baseScore: 82 },
  { topic: 'Quantum computing breakthroughs', category: 'science', baseScore: 89 },
  { topic: 'Creative writing tips and techniques', category: 'education', baseScore: 75 },
]

export async function GET() {
  try {
    // Simulate discovering viral topics
    const shuffled = [...trendingTopicsPool].sort(() => Math.random() - 0.5)
    const selected = shuffled.slice(0, 10)

    const topics = selected.map((item, index) => ({
      id: `topic-${Date.now()}-${index}`,
      topic: item.topic,
      score: Math.min(100, item.baseScore + Math.floor(Math.random() * 15)),
      category: item.category,
      timestamp: new Date().toISOString(),
    }))

    // Sort by score descending
    topics.sort((a, b) => b.score - a.score)

    return NextResponse.json({ topics })
  } catch (error) {
    console.error('Error fetching viral topics:', error)
    return NextResponse.json(
      { error: 'Failed to fetch viral topics' },
      { status: 500 }
    )
  }
}
