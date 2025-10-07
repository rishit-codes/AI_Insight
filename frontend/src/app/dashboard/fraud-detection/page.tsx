"use client";

import { useState } from 'react';
import DashboardNav from '@/components/DashboardNav';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Upload, Download, AlertCircle, Shield, AlertTriangle } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ScatterChart, Scatter } from 'recharts';

export default function FraudDetectionPage() {
  const [activeTab, setActiveTab] = useState('single');
  const [isLoading, setIsLoading] = useState(false);
  const [transactionResult, setTransactionResult] = useState<any>(null);
  const [batchResult, setBatchResult] = useState<any>(null);
  const [error, setError] = useState('');

  const [transactionData, setTransactionData] = useState({
    amount: '',
    time: '',
    merchantCategory: '',
    distance: ''
  });

  const handleSingleTransaction = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ml/fraud-detection/single', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(transactionData)
      });

      if (!response.ok) throw new Error('Analysis failed');

      const result = await response.json();
      setTransactionResult(result);
    } catch (err: any) {
      setError(err.message || 'Failed to analyze transaction');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBatchAnalysis = async () => {
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ml/fraud-detection/batch');
      if (!response.ok) throw new Error('Batch analysis failed');

      const result = await response.json();
      setBatchResult(result);
    } catch (err: any) {
      setError(err.message || 'Failed to perform batch analysis');
    } finally {
      setIsLoading(false);
    }
  };

  const exportResults = () => {
    if (!batchResult) return;
    
    const csv = [
      ['Transaction ID', 'Amount', 'Risk Score', 'Status'],
      ...batchResult.transactions.map((t: any) => [
        t.id, t.amount, t.riskScore, t.status
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'fraud-analysis-results.csv';
    a.click();
  };

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  return (
    <div className="flex h-screen bg-background">
      <DashboardNav />
      
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Credit Card Fraud Detection</h1>
            <p className="text-muted-foreground">
              Detect fraudulent transactions using anomaly detection algorithms
            </p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-6">
              <TabsTrigger value="single">Single Transaction</TabsTrigger>
              <TabsTrigger value="batch">Batch Analysis</TabsTrigger>
            </TabsList>

            <TabsContent value="single">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Analyze Transaction</CardTitle>
                    <CardDescription>
                      Enter transaction details to check for fraud
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSingleTransaction} className="space-y-4">
                      {error && (
                        <Alert variant="destructive">
                          <AlertCircle className="h-4 w-4" />
                          <AlertDescription>{error}</AlertDescription>
                        </Alert>
                      )}
                      
                      <div className="space-y-2">
                        <Label htmlFor="amount">Transaction Amount ($)</Label>
                        <Input
                          id="amount"
                          type="number"
                          step="0.01"
                          value={transactionData.amount}
                          onChange={(e) => setTransactionData({...transactionData, amount: e.target.value})}
                          placeholder="250.00"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="time">Time (hours since midnight)</Label>
                        <Input
                          id="time"
                          type="number"
                          value={transactionData.time}
                          onChange={(e) => setTransactionData({...transactionData, time: e.target.value})}
                          placeholder="14"
                          min="0"
                          max="23"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="merchantCategory">Merchant Category</Label>
                        <select
                          id="merchantCategory"
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                          value={transactionData.merchantCategory}
                          onChange={(e) => setTransactionData({...transactionData, merchantCategory: e.target.value})}
                          required
                        >
                          <option value="">Select category</option>
                          <option value="retail">Retail</option>
                          <option value="online">Online Shopping</option>
                          <option value="gas">Gas Station</option>
                          <option value="restaurant">Restaurant</option>
                          <option value="travel">Travel</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="distance">Distance from Home (miles)</Label>
                        <Input
                          id="distance"
                          type="number"
                          step="0.1"
                          value={transactionData.distance}
                          onChange={(e) => setTransactionData({...transactionData, distance: e.target.value})}
                          placeholder="5.2"
                          required
                        />
                      </div>

                      <Button type="submit" className="w-full" disabled={isLoading}>
                        {isLoading ? 'Analyzing...' : 'Analyze Transaction'}
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                {transactionResult && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Analysis Results</CardTitle>
                      <CardDescription>Fraud detection report</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-6">
                        <div className={`p-6 rounded-lg ${transactionResult.isFraud ? 'bg-red-50 dark:bg-red-950' : 'bg-green-50 dark:bg-green-950'}`}>
                          <div className="flex items-center gap-3 mb-4">
                            {transactionResult.isFraud ? (
                              <AlertTriangle className="w-10 h-10 text-red-600 dark:text-red-400" />
                            ) : (
                              <Shield className="w-10 h-10 text-green-600 dark:text-green-400" />
                            )}
                            <div>
                              <div className={`text-2xl font-bold ${transactionResult.isFraud ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>
                                {transactionResult.isFraud ? 'FRAUDULENT' : 'LEGITIMATE'}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                Risk Score: {transactionResult.riskScore}/100
                              </div>
                            </div>
                          </div>
                        </div>

                        <div>
                          <h4 className="font-semibold mb-4">Risk Factors</h4>
                          <ResponsiveContainer width="100%" height={200}>
                            <BarChart data={transactionResult.factors}>
                              <CartesianGrid strokeDasharray="3 3" />
                              <XAxis dataKey="factor" />
                              <YAxis />
                              <Tooltip />
                              <Bar dataKey="score" fill={transactionResult.isFraud ? "#ef4444" : "#22c55e"} />
                            </BarChart>
                          </ResponsiveContainer>
                        </div>

                        <div>
                          <h4 className="font-semibold mb-3">Transaction Details</h4>
                          <div className="space-y-2">
                            {transactionResult.details.map((detail: any, idx: number) => (
                              <div key={idx} className="flex justify-between p-2 bg-muted rounded text-sm">
                                <span className="text-muted-foreground">{detail.label}</span>
                                <span className="font-medium">{detail.value}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="font-semibold mb-2">Recommended Actions</h4>
                          <ul className="space-y-2">
                            {transactionResult.actions.map((action: string, idx: number) => (
                              <li key={idx} className="flex items-start gap-2 text-sm">
                                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                                {action}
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

            <TabsContent value="batch">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Batch Transaction Analysis</CardTitle>
                    <CardDescription>
                      Analyze multiple transactions for fraud patterns
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-4">
                      <Button onClick={handleBatchAnalysis} disabled={isLoading}>
                        {isLoading ? 'Analyzing...' : 'Run Batch Analysis'}
                      </Button>
                      {batchResult && (
                        <Button onClick={exportResults} variant="outline">
                          <Download className="w-4 h-4 mr-2" />
                          Export Results
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {batchResult && (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <Card>
                        <CardContent className="pt-6">
                          <div className="text-center">
                            <p className="text-sm text-muted-foreground mb-1">Total Transactions</p>
                            <p className="text-3xl font-bold">{batchResult.summary.total}</p>
                          </div>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="pt-6">
                          <div className="text-center">
                            <p className="text-sm text-muted-foreground mb-1">Fraudulent</p>
                            <p className="text-3xl font-bold text-red-600 dark:text-red-400">
                              {batchResult.summary.fraudulent}
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="pt-6">
                          <div className="text-center">
                            <p className="text-sm text-muted-foreground mb-1">Legitimate</p>
                            <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                              {batchResult.summary.legitimate}
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <Card>
                        <CardHeader>
                          <CardTitle>Fraud Distribution</CardTitle>
                          <CardDescription>Legitimate vs Fraudulent</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                              <Pie
                                data={batchResult.distribution}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={({name, percent}) => `${name}: ${(percent * 100).toFixed(0)}%`}
                                outerRadius={100}
                                fill="#8884d8"
                                dataKey="value"
                              >
                                {batchResult.distribution.map((entry: any, index: number) => (
                                  <Cell key={`cell-${index}`} fill={entry.name === 'Fraudulent' ? '#ef4444' : '#22c55e'} />
                                ))}
                              </Pie>
                              <Tooltip />
                            </PieChart>
                          </ResponsiveContainer>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle>Risk Score Timeline</CardTitle>
                          <CardDescription>Fraud scores over time</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={batchResult.timeline}>
                              <CartesianGrid strokeDasharray="3 3" />
                              <XAxis dataKey="time" />
                              <YAxis />
                              <Tooltip />
                              <Legend />
                              <Line type="monotone" dataKey="riskScore" stroke="#8884d8" strokeWidth={2} />
                            </LineChart>
                          </ResponsiveContainer>
                        </CardContent>
                      </Card>
                    </div>

                    <Card>
                      <CardHeader>
                        <CardTitle>Transaction Details</CardTitle>
                        <CardDescription>Recent analyzed transactions</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {batchResult.transactions.slice(0, 10).map((transaction: any) => (
                            <div key={transaction.id} className="flex items-center justify-between p-3 border rounded-lg">
                              <div className="flex items-center gap-3">
                                <div className={`w-2 h-2 rounded-full ${transaction.status === 'fraudulent' ? 'bg-red-500' : 'bg-green-500'}`} />
                                <div>
                                  <div className="font-medium">Transaction #{transaction.id}</div>
                                  <div className="text-sm text-muted-foreground">{transaction.category}</div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="font-semibold">${transaction.amount}</div>
                                <div className="text-sm text-muted-foreground">Risk: {transaction.riskScore}</div>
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