"use client";

import DashboardNav from '@/components/DashboardNav';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, FileText, CreditCard, TrendingUp, Target, Shield } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';

const modules = [
  {
    title: 'Customer Insights',
    description: 'Predict customer churn and segment customers using unsupervised learning',
    icon: Users,
    href: '/dashboard/customer-insights',
    color: 'bg-blue-500',
    features: ['Churn Prediction', 'Customer Segmentation', 'Data Visualization']
  },
  {
    title: 'Fake News Detector',
    description: 'Classify news articles and detect fake news using NLP techniques',
    icon: FileText,
    href: '/dashboard/fake-news',
    color: 'bg-purple-500',
    features: ['Text Classification', 'Topic Modeling', 'Word Cloud Analysis']
  },
  {
    title: 'Credit Card Fraud Detection',
    description: 'Detect fraudulent transactions using anomaly detection algorithms',
    icon: CreditCard,
    href: '/dashboard/fraud-detection',
    color: 'bg-red-500',
    features: ['Fraud Classification', 'Anomaly Detection', 'Statistical Analysis']
  }
];

const stats = [
  { label: 'Active Models', value: '3', icon: Target, color: 'text-blue-500' },
  { label: 'Predictions Made', value: '1,234', icon: TrendingUp, color: 'text-green-500' },
  { label: 'Accuracy Rate', value: '94.2%', icon: Shield, color: 'text-purple-500' }
];

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="flex h-screen bg-background">
      <DashboardNav />
      
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}!</h1>
            <p className="text-muted-foreground">
              Explore machine learning models and get insights from your data
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <Card key={stat.label}>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">{stat.label}</p>
                        <p className="text-3xl font-bold mt-1">{stat.value}</p>
                      </div>
                      <Icon className={`w-8 h-8 ${stat.color}`} />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-4">ML Modules</h2>
            <p className="text-muted-foreground mb-6">
              Select a module to start exploring machine learning capabilities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((module) => {
              const Icon = module.icon;
              return (
                <Link key={module.title} href={module.href}>
                  <Card className="h-full hover:shadow-lg transition-all cursor-pointer group">
                    <CardHeader>
                      <div className={`w-12 h-12 ${module.color} rounded-lg flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <CardTitle className="group-hover:text-primary transition-colors">
                        {module.title}
                      </CardTitle>
                      <CardDescription>{module.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {module.features.map((feature) => (
                          <li key={feature} className="text-sm flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}