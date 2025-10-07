import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { tenure, monthlyCharges, totalCharges, contractType } = await request.json();

    // Simulate ML prediction
    const tenureNum = parseFloat(tenure);
    const monthlyNum = parseFloat(monthlyCharges);
    const totalNum = parseFloat(totalCharges);

    // Simple heuristic model
    let churnScore = 0;
    
    if (tenureNum < 12) churnScore += 30;
    if (monthlyNum > 70) churnScore += 20;
    if (contractType === 'month-to-month') churnScore += 35;
    if (totalNum / tenureNum > 100) churnScore += 15;

    const probability = Math.min(churnScore, 95);
    const willChurn = probability > 50;

    const factors = [
      { factor: 'Tenure', impact: tenureNum < 12 ? 8 : 3 },
      { factor: 'Monthly Cost', impact: monthlyNum > 70 ? 7 : 4 },
      { factor: 'Contract Type', impact: contractType === 'month-to-month' ? 9 : 2 },
      { factor: 'Total Charges', impact: totalNum / tenureNum > 100 ? 6 : 3 }
    ];

    const recommendations = willChurn 
      ? [
          'Offer long-term contract with discount',
          'Provide personalized retention offer',
          'Schedule customer success call',
          'Consider loyalty rewards program'
        ]
      : [
          'Monitor engagement metrics',
          'Maintain current service level',
          'Consider upsell opportunities',
          'Collect feedback for improvements'
        ];

    return NextResponse.json({
      willChurn,
      probability,
      factors,
      recommendations
    });
  } catch (error) {
    return NextResponse.json(
      { message: 'Prediction failed' },
      { status: 500 }
    );
  }
}