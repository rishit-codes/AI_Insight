"use client";

import { useState } from 'react';
import DashboardNav from '@/components/DashboardNav';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Upload, TrendingUp, Users, AlertCircle } from 'lucide-react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ScatterChart, Scatter } from 'recharts';

export default function CustomerInsightsPage() {
  const [activeTab, setActiveTab] = useState('churn');
  const [isLoading, setIsLoading] = useState(false);
  const [churnResult, setChurnResult] = useState<any>(null);
  const [segmentationResult, setSegmentationResult] = useState<any>(null);
  const [error, setError] = useState('');

  // Churn prediction form
  const [churnData, setChurnData] = useState({
    tenure: '',
    monthlyCharges: '',
    totalCharges: '',
    contractType: 'month-to-month'
  });

  const handleChurnPredict = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ml/customer-insights/churn', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(churnData)
      });

      if (!response.ok) throw new Error('Prediction failed');

      const result = await response.json();
      setChurnResult(result);
    } catch (err: any) {
      setError(err.message || 'Failed to predict churn');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSegmentation = async () => {
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ml/customer-insights/segmentation');
      if (!response.ok) throw new Error('Segmentation failed');

      const result = await response.json();
      setSegmentationResult(result);
    } catch (err: any) {
      setError(err.message || 'Failed to perform segmentation');
    } finally {
      setIsLoading(false);
    }
  };

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

  return (
    <div className="flex h-screen bg-background">
      <DashboardNav />
      
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Customer Insights</h1>
            <p className="text-muted-foreground">
              Predict customer churn and discover customer segments using machine learning
            </p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-6">
              <TabsTrigger value="churn">Churn Prediction</TabsTrigger>
              <TabsTrigger value="segmentation">Customer Segmentation</TabsTrigger>
            </TabsList>

            <TabsContent value="churn">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Predict Customer Churn</CardTitle>
                    <CardDescription>
                      Enter customer data to predict churn probability
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleChurnPredict} className="space-y-4">
                      {error && (
                        <Alert variant="destructive">
                          <AlertCircle className="h-4 w-4" />
                          <AlertDescription>{error}</AlertDescription>
                        </Alert>
                      )}
                      
                      <div className="space-y-2">
                        <Label htmlFor="tenure">Tenure (months)</Label>
                        <Input
                          id="tenure"
                          type="number"
                          value={churnData.tenure}
                          onChange={(e) => setChurnData({...churnData, tenure: e.target.value})}
                          placeholder="12"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="monthlyCharges">Monthly Charges ($)</Label>
                        <Input
                          id="monthlyCharges"
                          type="number"
                          step="0.01"
                          value={churnData.monthlyCharges}
                          onChange={(e) => setChurnData({...churnData, monthlyCharges: e.target.value})}
                          placeholder="70.35"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="totalCharges">Total Charges ($)</Label>
                        <Input
                          id="totalCharges"
                          type="number"
                          step="0.01"
                          value={churnData.totalCharges}
                          onChange={(e) => setChurnData({...churnData, totalCharges: e.target.value})}
                          placeholder="1397.48"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="contractType">Contract Type</Label>
                        <select
                          id="contractType"
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                          value={churnData.contractType}
                          onChange={(e) => setChurnData({...churnData, contractType: e.target.value})}
                        >
                          <option value="month-to-month">Month-to-month</option>
                          <option value="one-year">One year</option>
                          <option value="two-year">Two year</option>
                        </select>
                      </div>

                      <Button type="submit" className="w-full" disabled={isLoading}>
                        {isLoading ? 'Predicting...' : 'Predict Churn'}
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                {churnResult && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Prediction Results</CardTitle>
                      <CardDescription>Churn analysis for the customer</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-6">
                        <div className={`p-6 rounded-lg ${churnResult.willChurn ? 'bg-red-50 dark:bg-red-950' : 'bg-green-50 dark:bg-green-950'}`}>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium">Churn Prediction</span>
                            <span className={`text-2xl font-bold ${churnResult.willChurn ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>
                              {churnResult.willChurn ? 'HIGH RISK' : 'LOW RISK'}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">Churn Probability</span>
                            <span className="text-xl font-semibold">{churnResult.probability}%</span>
                          </div>
                        </div>

                        <div>
                          <h4 className="font-semibold mb-4">Risk Factors</h4>
                          <ResponsiveContainer width="100%" height={200}>
                            <BarChart data={churnResult.factors}>
                              <CartesianGrid strokeDasharray="3 3" />
                              <XAxis dataKey="factor" />
                              <YAxis />
                              <Tooltip />
                              <Bar dataKey="impact" fill="#8884d8" />
                            </BarChart>
                          </ResponsiveContainer>
                        </div>

                        <div>
                          <h4 className="font-semibold mb-2">Recommendations</h4>
                          <ul className="space-y-2">
                            {churnResult.recommendations.map((rec: string, idx: number) => (
                              <li key={idx} className="flex items-start gap-2 text-sm">
                                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                                {rec}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>

            <TabsContent value="segmentation">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Customer Segmentation</CardTitle>
                    <CardDescription>
                      Discover customer groups using K-means clustering
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button onClick={handleSegmentation} disabled={isLoading}>
                      {isLoading ? 'Analyzing...' : 'Run Segmentation Analysis'}
                    </Button>
                  </CardContent>
                </Card>

                {segmentationResult && (
                  <>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <Card>
                        <CardHeader>
                          <CardTitle>Segment Distribution</CardTitle>
                          <CardDescription>Customer count by segment</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                              <Pie
                                data={segmentationResult.distribution}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={({name, percent}) => `${name}: ${(percent * 100).toFixed(0)}%`}
                                outerRadius={100}
                                fill="#8884d8"
                                dataKey="value"
                              >
                                {segmentationResult.distribution.map((entry: any, index: number) => (
                                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                              </Pie>
                              <Tooltip />
                            </PieChart>
                          </ResponsiveContainer>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle>Customer Clusters</CardTitle>
                          <CardDescription>Tenure vs Monthly Charges</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <ResponsiveContainer width="100%" height={300}>
                            <ScatterChart>
                              <CartesianGrid />
                              <XAxis type="number" dataKey="tenure" name="Tenure" />
                              <YAxis type="number" dataKey="monthlyCharges" name="Monthly Charges" />
                              <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                              <Legend />
                              {segmentationResult.clusters.map((cluster: any, idx: number) => (
                                <Scatter
                                  key={idx}
                                  name={cluster.name}
                                  data={cluster.data}
                                  fill={COLORS[idx % COLORS.length]}
                                />
                              ))}
                            </ScatterChart>
                          </ResponsiveContainer>
                        </CardContent>
                      </Card>
                    </div>

                    <Card>
                      <CardHeader>
                        <CardTitle>Segment Characteristics</CardTitle>
                        <CardDescription>Key metrics for each customer segment</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {segmentationResult.segments.map((segment: any, idx: number) => (
                            <div key={idx} className="p-4 border rounded-lg">
                              <div className="flex items-center gap-2 mb-3">
                                <div className={`w-3 h-3 rounded-full`} style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                                <h4 className="font-semibold">{segment.name}</h4>
                              </div>
                              <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Avg Tenure:</span>
                                  <span className="font-medium">{segment.avgTenure} months</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Avg Monthly:</span>
                                  <span className="font-medium">${segment.avgMonthly}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Customers:</span>
                                  <span className="font-medium">{segment.count}</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}