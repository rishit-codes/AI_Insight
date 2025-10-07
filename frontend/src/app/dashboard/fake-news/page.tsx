"use client";

import { useState } from 'react';
import DashboardNav from '@/components/DashboardNav';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileText, AlertCircle, CheckCircle, XCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function FakeNewsPage() {
  const [activeTab, setActiveTab] = useState('classify');
  const [isLoading, setIsLoading] = useState(false);
  const [newsText, setNewsText] = useState('');
  const [classificationResult, setClassificationResult] = useState<any>(null);
  const [topicResult, setTopicResult] = useState<any>(null);
  const [error, setError] = useState('');

  const handleClassify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ml/fake-news/classify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: newsText })
      });

      if (!response.ok) throw new Error('Classification failed');

      const result = await response.json();
      setClassificationResult(result);
    } catch (err: any) {
      setError(err.message || 'Failed to classify news');
    } finally {
      setIsLoading(false);
    }
  };

  const handleTopicModeling = async () => {
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ml/fake-news/topics');
      if (!response.ok) throw new Error('Topic modeling failed');

      const result = await response.json();
      setTopicResult(result);
    } catch (err: any) {
      setError(err.message || 'Failed to perform topic modeling');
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
            <h1 className="text-3xl font-bold mb-2">Fake News Detector</h1>
            <p className="text-muted-foreground">
              Classify news articles and detect fake news using natural language processing
            </p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-6">
              <TabsTrigger value="classify">Text Classification</TabsTrigger>
              <TabsTrigger value="topics">Topic Modeling</TabsTrigger>
            </TabsList>

            <TabsContent value="classify">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Analyze News Article</CardTitle>
                    <CardDescription>
                      Paste a news article to check its credibility
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleClassify} className="space-y-4">
                      {error && (
                        <Alert variant="destructive">
                          <AlertCircle className="h-4 w-4" />
                          <AlertDescription>{error}</AlertDescription>
                        </Alert>
                      )}
                      
                      <Textarea
                        placeholder="Paste news article text here..."
                        value={newsText}
                        onChange={(e) => setNewsText(e.target.value)}
                        className="min-h-[300px]"
                        required
                      />

                      <Button type="submit" className="w-full" disabled={isLoading || !newsText}>
                        {isLoading ? 'Analyzing...' : 'Analyze Article'}
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                {classificationResult && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Classification Results</CardTitle>
                      <CardDescription>AI-powered credibility analysis</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-6">
                        <div className={`p-6 rounded-lg ${classificationResult.isFake ? 'bg-red-50 dark:bg-red-950' : 'bg-green-50 dark:bg-green-950'}`}>
                          <div className="flex items-center gap-3 mb-4">
                            {classificationResult.isFake ? (
                              <XCircle className="w-10 h-10 text-red-600 dark:text-red-400" />
                            ) : (
                              <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
                            )}
                            <div>
                              <div className={`text-2xl font-bold ${classificationResult.isFake ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>
                                {classificationResult.isFake ? 'LIKELY FAKE' : 'LIKELY REAL'}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                Confidence: {classificationResult.confidence}%
                              </div>
                            </div>
                          </div>
                        </div>

                        <div>
                          <h4 className="font-semibold mb-4">Confidence Scores</h4>
                          <ResponsiveContainer width="100%" height={200}>
                            <BarChart data={classificationResult.scores}>
                              <CartesianGrid strokeDasharray="3 3" />
                              <XAxis dataKey="label" />
                              <YAxis />
                              <Tooltip />
                              <Bar dataKey="score" fill="#8884d8" />
                            </BarChart>
                          </ResponsiveContainer>
                        </div>

                        <div>
                          <h4 className="font-semibold mb-3">Key Indicators</h4>
                          <div className="space-y-2">
                            {classificationResult.indicators.map((indicator: any, idx: number) => (
                              <div key={idx} className="flex items-center gap-2 p-2 bg-muted rounded">
                                <div className={`w-2 h-2 rounded-full ${indicator.type === 'positive' ? 'bg-green-500' : 'bg-red-500'}`} />
                                <span className="text-sm">{indicator.text}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="font-semibold mb-2">Word Analysis</h4>
                          <div className="flex flex-wrap gap-2">
                            {classificationResult.keywords.map((keyword: string, idx: number) => (
                              <span key={idx} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                                {keyword}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>

            <TabsContent value="topics">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Topic Modeling</CardTitle>
                    <CardDescription>
                      Discover common topics in news articles using LDA
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button onClick={handleTopicModeling} disabled={isLoading}>
                      {isLoading ? 'Analyzing...' : 'Run Topic Analysis'}
                    </Button>
                  </CardContent>
                </Card>

                {topicResult && (
                  <>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <Card>
                        <CardHeader>
                          <CardTitle>Topic Distribution</CardTitle>
                          <CardDescription>Common themes in analyzed articles</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                              <Pie
                                data={topicResult.distribution}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={({name, percent}) => `${name}: ${(percent * 100).toFixed(0)}%`}
                                outerRadius={100}
                                fill="#8884d8"
                                dataKey="value"
                              >
                                {topicResult.distribution.map((entry: any, index: number) => (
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
                          <CardTitle>Topic Frequency</CardTitle>
                          <CardDescription>How often topics appear</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={topicResult.frequency}>
                              <CartesianGrid strokeDasharray="3 3" />
                              <XAxis dataKey="topic" />
                              <YAxis />
                              <Tooltip />
                              <Bar dataKey="count" fill="#8884d8" />
                            </BarChart>
                          </ResponsiveContainer>
                        </CardContent>
                      </Card>
                    </div>

                    <Card>
                      <CardHeader>
                        <CardTitle>Top Keywords by Topic</CardTitle>
                        <CardDescription>Most relevant words for each topic</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {topicResult.topics.map((topic: any, idx: number) => (
                            <div key={idx} className="p-4 border rounded-lg">
                              <div className="flex items-center gap-2 mb-3">
                                <div className={`w-3 h-3 rounded-full`} style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                                <h4 className="font-semibold">{topic.name}</h4>
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {topic.keywords.map((keyword: string, kidx: number) => (
                                  <span key={kidx} className="px-2 py-1 bg-muted text-xs rounded">
                                    {keyword}
                                  </span>
                                ))}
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