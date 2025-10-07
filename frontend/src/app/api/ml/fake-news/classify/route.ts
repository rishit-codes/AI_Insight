import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json();

    // Simulate NLP classification
    const fakeIndicators = ['shocking', 'unbelievable', 'breaking', 'exclusive', 'urgent', 'secret'];
    const realIndicators = ['according to', 'study shows', 'research', 'expert', 'report'];

    const textLower = text.toLowerCase();
    let fakeScore = 0;
    let realScore = 0;

    fakeIndicators.forEach(word => {
      if (textLower.includes(word)) fakeScore += 15;
    });

    realIndicators.forEach(word => {
      if (textLower.includes(word)) realScore += 12;
    });

    // Add randomness for demonstration
    fakeScore += Math.random() * 20;
    realScore += Math.random() * 20;

    const isFake = fakeScore > realScore;
    const confidence = Math.round(Math.abs(fakeScore - realScore) / (fakeScore + realScore) * 100);

    const scores = [
      { label: 'Fake', score: Math.round(fakeScore) },
      { label: 'Real', score: Math.round(realScore) }
    ];

    const indicators = isFake
      ? [
          { type: 'negative', text: 'Sensationalist language detected' },
          { type: 'negative', text: 'Lack of credible sources' },
          { type: 'negative', text: 'Emotional manipulation patterns' }
        ]
      : [
          { type: 'positive', text: 'Credible sources referenced' },
          { type: 'positive', text: 'Balanced reporting style' },
          { type: 'positive', text: 'Factual language used' }
        ];

    const keywords = text.split(' ')
      .filter(word => word.length > 5)
      .slice(0, 8)
      .map(word => word.replace(/[^a-zA-Z]/g, '').toLowerCase());

    return NextResponse.json({
      isFake,
      confidence,
      scores,
      indicators,
      keywords
    });
  } catch (error) {
    return NextResponse.json(
      { message: 'Classification failed' },
      { status: 500 }
    );
  }
}