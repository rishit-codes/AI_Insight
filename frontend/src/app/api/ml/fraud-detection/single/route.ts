import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { amount, time, merchantCategory, distance } = await request.json();

    // Simulate anomaly detection
    const amountNum = parseFloat(amount);
    const timeNum = parseFloat(time);
    const distanceNum = parseFloat(distance);

    let riskScore = 0;

    // Risk factors
    if (amountNum > 500) riskScore += 25;
    if (timeNum < 6 || timeNum > 22) riskScore += 20;
    if (distanceNum > 100) riskScore += 30;
    if (merchantCategory === 'online') riskScore += 15;
    if (amountNum > 1000 && distanceNum > 50) riskScore += 10;

    const isFraud = riskScore > 50;

    const factors = [
      { factor: 'Amount', score: amountNum > 500 ? 8 : 3 },
      { factor: 'Time', score: (timeNum < 6 || timeNum > 22) ? 7 : 2 },
      { factor: 'Distance', score: distanceNum > 100 ? 9 : 3 },
      { factor: 'Category', score: merchantCategory === 'online' ? 6 : 4 }
    ];

    const details = [
      { label: 'Transaction Amount', value: `$${amountNum.toFixed(2)}` },
      { label: 'Time of Day', value: `${timeNum}:00` },
      { label: 'Merchant Category', value: merchantCategory },
      { label: 'Distance from Home', value: `${distanceNum} miles` },
      { label: 'Risk Level', value: isFraud ? 'High' : 'Low' }
    ];

    const actions = isFraud
      ? [
          'Block transaction immediately',
          'Send fraud alert to cardholder',
          'Require additional verification',
          'Review account activity',
          'Contact cardholder via phone'
        ]
      : [
          'Approve transaction',
          'Continue monitoring',
          'Update customer profile',
          'Log transaction for analysis'
        ];

    return NextResponse.json({
      isFraud,
      riskScore: Math.min(riskScore, 100),
      factors,
      details,
      actions
    });
  } catch (error) {
    return NextResponse.json(
      { message: 'Analysis failed' },
      { status: 500 }
    );
  }
}