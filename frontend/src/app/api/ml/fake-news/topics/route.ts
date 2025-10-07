import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    // Simulate LDA topic modeling results
    const distribution = [
      { name: 'Politics', value: 245 },
      { name: 'Technology', value: 189 },
      { name: 'Health', value: 167 },
      { name: 'Entertainment', value: 142 },
      { name: 'Business', value: 98 }
    ];

    const frequency = [
      { topic: 'Politics', count: 245 },
      { topic: 'Technology', count: 189 },
      { topic: 'Health', count: 167 },
      { topic: 'Entertainment', count: 142 },
      { topic: 'Business', count: 98 }
    ];

    const topics = [
      {
        name: 'Politics',
        keywords: ['election', 'government', 'policy', 'vote', 'congress', 'president']
      },
      {
        name: 'Technology',
        keywords: ['AI', 'software', 'innovation', 'digital', 'data', 'cyber']
      },
      {
        name: 'Health',
        keywords: ['medical', 'treatment', 'disease', 'vaccine', 'research', 'study']
      },
      {
        name: 'Entertainment',
        keywords: ['movie', 'celebrity', 'music', 'film', 'show', 'award']
      },
      {
        name: 'Business',
        keywords: ['market', 'economy', 'company', 'stock', 'finance', 'trade']
      }
    ];

    return NextResponse.json({
      distribution,
      frequency,
      topics
    });
  } catch (error) {
    return NextResponse.json(
      { message: 'Topic modeling failed' },
      { status: 500 }
    );
  }
}