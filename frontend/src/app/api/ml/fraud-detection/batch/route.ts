import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    // Simulate batch transaction analysis
    const generateTransaction = (id: number) => {
      const isFraud = Math.random() > 0.7;
      const amount = isFraud 
        ? Math.floor(Math.random() * 2000) + 500 
        : Math.floor(Math.random() * 200) + 10;
      const riskScore = isFraud 
        ? Math.floor(Math.random() * 40) + 60 
        : Math.floor(Math.random() * 50) + 10;
      
      const categories = ['retail', 'online', 'gas', 'restaurant', 'travel'];
      
      return {
        id: `TXN${String(id).padStart(5, '0')}`,
        amount: amount.toFixed(2),
        riskScore,
        status: isFraud ? 'fraudulent' : 'legitimate',
        category: categories[Math.floor(Math.random() * categories.length)]
      };
    };

    const transactions = Array.from({ length: 100 }, (_, i) => generateTransaction(i + 1));
    
    const fraudulent = transactions.filter(t => t.status === 'fraudulent').length;
    const legitimate = transactions.filter(t => t.status === 'legitimate').length;

    const summary = {
      total: transactions.length,
      fraudulent,
      legitimate
    };

    const distribution = [
      { name: 'Legitimate', value: legitimate },
      { name: 'Fraudulent', value: fraudulent }
    ];

    const timeline = Array.from({ length: 24 }, (_, i) => ({
      time: `${i}:00`,
      riskScore: Math.floor(Math.random() * 60) + 20
    }));

    return NextResponse.json({
      summary,
      distribution,
      timeline,
      transactions
    });
  } catch (error) {
    return NextResponse.json(
      { message: 'Batch analysis failed' },
      { status: 500 }
    );
  }
}