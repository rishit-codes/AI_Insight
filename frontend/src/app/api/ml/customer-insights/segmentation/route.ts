import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    // Simulate K-means clustering results
    const distribution = [
      { name: 'High Value', value: 156 },
      { name: 'Growing', value: 298 },
      { name: 'At Risk', value: 187 }
    ];

    const clusters = [
      {
        name: 'High Value',
        data: Array.from({ length: 50 }, () => ({
          tenure: Math.floor(Math.random() * 30) + 40,
          monthlyCharges: Math.floor(Math.random() * 40) + 80
        }))
      },
      {
        name: 'Growing',
        data: Array.from({ length: 50 }, () => ({
          tenure: Math.floor(Math.random() * 30) + 10,
          monthlyCharges: Math.floor(Math.random() * 30) + 50
        }))
      },
      {
        name: 'At Risk',
        data: Array.from({ length: 50 }, () => ({
          tenure: Math.floor(Math.random() * 20) + 1,
          monthlyCharges: Math.floor(Math.random() * 40) + 70
        }))
      }
    ];

    const segments = [
      {
        name: 'High Value',
        avgTenure: 55,
        avgMonthly: 98.50,
        count: 156,
        description: 'Long-term customers with high spending'
      },
      {
        name: 'Growing',
        avgTenure: 24,
        avgMonthly: 65.30,
        count: 298,
        description: 'New customers with growth potential'
      },
      {
        name: 'At Risk',
        avgTenure: 8,
        avgMonthly: 89.20,
        count: 187,
        description: 'High churn risk customers'
      }
    ];

    return NextResponse.json({
      distribution,
      clusters,
      segments
    });
  } catch (error) {
    return NextResponse.json(
      { message: 'Segmentation failed' },
      { status: 500 }
    );
  }
}